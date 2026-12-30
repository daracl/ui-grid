import type { Config } from '@t/GridConfig';

import type { DataSearch } from './search/DataSearch';
import type { BodyStyle, ThemeType } from '@/constantStyles';
import type { DaraGrid } from '@/DaraGrid';
import type { AddRowOptions, RowId } from '@/types/Common';
import type { FieldItem } from '@/types/GridField';
import type { GridOptions } from '@/types/GridOptions';
import type { Message } from '@/types/Message';
import type { PagingInfo } from '@/types/PagingInfo';
import { debounce } from '@daracl/core/utils';
import { ALL_ICONS } from '@/constantIcons';
import {
  FIELD_LAYER_CLASS,
  FIELD_PREFIX,
  HoverModeMap,
  INSTANCE_ATTR_KEY,
  ItemStatusMap,
  LAYER_ATTR_NAME,
  ROW_FIELD,
} from '@/constants';
import { initConfig, initEditInfo, initScrollInfo } from '@/defaultGridConfig';
import { initGridOptions } from '@/defaultGridOption';
import { DaraElement } from '@/element/DaraElement';
import { SelectionInfo } from '@/selection/selection';
import { GroupDataManager } from '@/service/GroupDataManager';
import { ListDataManager } from '@/service/ListDataManager';
import { DataSourceError } from '@/service/remote/DataSourceError';
import { prepareDataSourceOptions, RemoteDataController } from '@/service/remote/RemoteDataController';
import { TreeDataManager } from '@/service/TreeDataManager';
import { getCheckboxMode, isFieldEditable } from '@/util/gridUtils';
import { html } from '@/util/htmlTemplate';
import { Language } from '@/util/Language';
import { isString, isVisible } from '@/util/utils';
import { Toolbar } from '@/view/toolbar/Toolbar';
import { StructureBuilder } from './builder/StructureBuilder';
import { collectCheckedItems } from './CheckedItems';
import { Footer } from './footer/Footer';
import { applyBodyStyle, applyGridTheme } from './GridAppearance';
import { Body } from './main/body/Body';
import { ContextMenu } from './main/ContextMenu';
import { Header } from './main/header/Header';
import { Scroll } from './main/scroll/Scroll';
import { Summary } from './main/Summary';
import { ApiDataSearch } from './search/ApiDataSearch';
import { FullDataSearch } from './search/FullDataSearch';
import { SimpleDataSearch } from './search/SimpleDataSearch';

const SCROLL_MODE = ['none', 'horizontal', 'vertical', 'both'];

interface GridSize {
  height: number;
  width: number;
}

let DARA_GRID_SEQ = 0;

let INIT_GRID_GLOBAL_EVNET = false;

// all instance
const ALL_INSTANCE = new Map<string, GridMain>();

// 하위 그리드를 만드는 동안의 상위 그리드. 하위 그리드는 생성 중에도 상위 그리드의 레이어를 닫지 않아야 한다.
let CREATING_PARENT_GRID: GridMain | undefined;

/** 하위 그리드를 만드는 동안의 상위 그리드를 바꾸고 이전 값을 반환한다. */
function setCreatingParentGrid(parentGrid: GridMain | undefined): GridMain | undefined {
  const beforeParent = CREATING_PARENT_GRID;
  CREATING_PARENT_GRID = parentGrid;
  return beforeParent;
}

const GRID_TEMPLATE = getGridTemplate();
/**
 * GridMain class
 *
 * @class GridMain
 * @typedef {GridMain}
 */
export class GridMain {
  private grid: DaraGrid;

  private readonly opts: GridOptions;

  private language: Language;

  // grid 설정
  private cfg: Config;

  private toolbar: Toolbar;

  private header: Header;

  private body: Body;

  private footer: Footer;

  private scroll: Scroll;

  private summary: Summary;

  private contextMenu: ContextMenu;

  private dataSearch: DataSearch;

  private mainElement: DaraElement;

  private layoutElement: DaraElement;

  private rendererLayerElement: HTMLElement;

  private gridKeyInput: HTMLInputElement;
  private gridFocusTarget: HTMLElement;

  public selectionInfo: SelectionInfo;

  private currentSize: GridSize;

  private initGridSize: GridSize;

  /**
   * grid id
   */
  private readonly $instanceId: string;

  private readonly gridElement: DaraElement;

  private readonly orginStyle: string;

  private readonly openLayers: HTMLElement[] = [];

  /** 이 그리드를 레이어 안에 만든 상위 그리드(createChildGrid) */
  private parentGrid?: GridMain;
  private readonly layerPositions = new Map<HTMLElement, () => void>();

  private resizeObserver: ResizeObserver;
  private resizeFrame: number | null = null;
  private destroyed = false;

  /** 트리 지연 로딩 요청 취소용 컨트롤러 (setItems·destroy 시 abort) */
  private treeLoadController: AbortController | null = null;
  /** setItems·destroy 이후 도착한 지연 로딩 응답을 버리기 위한 세대 번호 */
  private treeLoadGeneration = 0;

  private windowResizeHandler?: () => void;
  private cancelWindowResize?: () => void;

  private readonly structureBuilder: StructureBuilder;

  /** dataSource 옵션이 있을 때만 생성되는 서버 연동 컨트롤러 */
  private remote?: RemoteDataController;

  constructor(grid: DaraGrid, element: HTMLElement, options: GridOptions, message?: Message) {
    const opts = initGridOptions(options);
    prepareDataSourceOptions(opts, options, (page) => {
      void this.remote?.goToPage(page);
    });

    this.grid = grid;
    this.parentGrid = CREATING_PARENT_GRID;
    this.language = new Language();

    if (message) this.language.setMessage(message);

    this.cfg = initConfig(opts);
    if (opts.groupingFields?.length) {
      this.cfg.dataManager = new GroupDataManager(opts, this);
    } else if (opts.tree) {
      this.cfg.dataManager = new TreeDataManager(opts, this);
    } else {
      this.cfg.dataManager = new ListDataManager(opts, this);
    }

    this.structureBuilder = new StructureBuilder(opts, this);

    this.opts = opts;

    const beforeUid = element.getAttribute(INSTANCE_ATTR_KEY);

    if (beforeUid && ALL_INSTANCE.get(beforeUid)) {
      ALL_INSTANCE.get(beforeUid)?.destroy();
    }

    this.$instanceId = beforeUid ?? `${FIELD_PREFIX}${++DARA_GRID_SEQ}`;
    this.orginStyle = element.style.cssText;

    element.setAttribute(INSTANCE_ATTR_KEY, this.$instanceId);

    this.gridElement = new DaraElement(element);

    ALL_INSTANCE.set(this.$instanceId, this);

    if (opts.dataSource) {
      this.remote = new RemoteDataController(this, grid);
    }
  }

  /**
   * 서버 연동 컨트롤러. dataSource 옵션이 없으면 오류를 던진다.
   */
  /** toolbar.remote 설정에 따른 자동 서버 조회. dataSource가 없으면 무시한다. */
  public searchByToolbar(trigger: 'search' | 'change'): void {
    this.remote?.searchByToolbar(trigger);
  }

  public getRemote(): RemoteDataController {
    if (!this.remote) throw new DataSourceError('CONFIG', 'dataSource option is not configured');
    return this.remote;
  }

  public init() {
    const opts = this.opts;

    this.initGridSize = {
      height: opts.height === 'auto' ? -1 : opts.height,
      width: opts.width === 'auto' ? -1 : opts.width,
    };

    this.initElement();

    this.calculation();

    this.initMainView();

    this.initEvent();

    this.initDocumentGlobalEvent();

    // dataSource.autoLoad: 생성 직후 사용자 코드가 끝난 뒤(마이크로태스크) 서버 조회를 실행한다. 실패는 loadError 이벤트로 알린다.
    if (opts.dataSource?.autoLoad && opts.dataSource.load) {
      const remote = this.remote;
      void Promise.resolve().then(() => remote?.load()).catch(() => undefined);
    }
  }

  /**
   * grid 전체 이벤트
   */
  initDocumentGlobalEvent() {
    if (INIT_GRID_GLOBAL_EVNET) return;
    INIT_GRID_GLOBAL_EVNET = true;

    document.addEventListener('pointerdown', GridMain.globalPointerDownHandler);
  }

  /** 그리드 바깥 클릭 시 모든 인스턴스의 포커스를 해제합니다. */
  private static readonly globalPointerDownHandler = (e: Event) => {
    const path = e.composedPath();
    ALL_INSTANCE.forEach((grid) => {
      const gridElement = grid.gridElement.getElement();

      if (!path.includes(gridElement)) {
        grid.setGridFocusOut(e);
      }
    });
  };

  public static getInstance(eleOrId: HTMLElement | string): DaraGrid | null {
    let id;
    if (isString(eleOrId)) {
      id = eleOrId;
    } else {
      id = eleOrId instanceof HTMLElement ? eleOrId?.getAttribute(INSTANCE_ATTR_KEY) : '';
    }

    if (id) {
      return ALL_INSTANCE.get(id)?.grid ?? null;
    }

    return null;
  }

  public static allInstance() {
    return ALL_INSTANCE;
  }

  public element() {
    return this.gridElement;
  }

  public getGridKeyInputElement() {
    return this.gridKeyInput;
  }

  public config() {
    return this.cfg;
  }

  public options() {
    return this.opts;
  }

  public i18n() {
    return this.language;
  }

  /**
   * init grid element
   */
  private initElement() {
    const cfg = this.cfg;
    const opts = this.opts;

    const gridElement = GRID_TEMPLATE.content.firstElementChild!.cloneNode(true) as HTMLElement;

    // empty text
    const emptyText = gridElement.querySelector('.empty-text');

    if (emptyText) {
      emptyText.textContent = this.i18n().getMessage('no.data');
    }

    // append
    this.gridElement.getElement().appendChild(gridElement);

    this.gridKeyInput = gridElement.querySelector('.dg-text-editor') as HTMLInputElement;
    this.gridKeyInput.id = `dg_text_${this.$instanceId}`;
    this.gridFocusTarget = gridElement.querySelector('.dg-focus-target') as HTMLElement;

    if (this.cfg.disableVerticalScroll) {
      gridElement.classList.add('dg-auto-height');
    }
    this.layoutElement = new DaraElement(this.gridElement.find('.daracl-grid .dg-layout'));

    this.setGridStyle(this.opts.style);

    this.rendererLayerElement = this.gridElement.find('.dg-layers');

    this.mainElement = new DaraElement(this.gridElement.find('.dg-main'));
    // 셀 안 상자형 요소(dropdown·button 등)가 행 높이에 맞춰 크기를 줄일 수 있게 전달한다.
    this.mainElement.getElement().style.setProperty('--dg-row-height', `${cfg.rowHeight}px`);

    const hoverClassName = opts.hoverMode ? HoverModeMap[opts.hoverMode] ?? HoverModeMap.cell : HoverModeMap.cell;

    this.mainElement.addClass(
      opts.selectionMode === 'none' ? 'dg-select' : 'dg-noselect',
      `dg-body-hover-${hoverClassName}`,
    );

    this.setTheme(this.opts.theme);

    const style = window.getComputedStyle(this.mainElement.getElement());

    cfg.fontFamily = style.fontFamily;
    cfg.fontSize = style.fontSize;

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d') as CanvasRenderingContext2D;
    context.font = `${style.fontSize} ${style.fontFamily}`; // "16px Arial";
    cfg.canvasContext = context;
  }

  /**
   * init main object viewer
   *
   * @private
   */
  private initMainView() {
    const opts = this.opts;

    this.toolbar = new Toolbar(this);

    this.selectionInfo = new SelectionInfo(this, opts, this.cfg);

    this.header = new Header(this);
    this.body = new Body(this);
    this.summary = new Summary(this);

    if (opts.search.enabled) {
      this.dataSearch = opts.search.mode === 'full' ? new FullDataSearch(this) : new SimpleDataSearch(this);
    } else {
      this.dataSearch = new ApiDataSearch(this);
    }

    this.scroll = new Scroll(this);

    this.footer = new Footer(this);

    this.contextMenu = new ContextMenu(this);

    this.toolbar.init();
    this.selectionInfo.initSelection();

    this.body.init();

    this.summary.init();

    this.footer.init();

    this.scroll.init();

    this.contextMenu.init();

    this.refreshBody(true, 'init');
  }

  public getRendererLayerElement() {
    return this.rendererLayerElement;
  }

  public uid() {
    return this.$instanceId;
  }

  /**
   * init event
   *
   * @public
   */
  public initEvent() {
    const cfg = this.cfg;

    // 고정 크기 그리드에서도 열린 편집 레이어는 브라우저 resize를 따라갑니다.
    this.initResizeEvent();

    const rendererLayerElement = this.rendererLayerElement;

    // focus in, mousedown
    cfg.eventManager.on({ el: this.mainElement.getElement(), type: 'mousedown' }, (e: UIEvent) => {
      const path = e.composedPath();
      if (path.includes(rendererLayerElement)) {
        return;
      }
      e?.preventDefault();
      this.setGridFocusIn(e);
    });

    const dgLayersElement = rendererLayerElement;

    const layerSelector = `[${LAYER_ATTR_NAME}]`;

    cfg.eventManager.off(dgLayersElement, 'wheel DOMMouseScroll');
    cfg.eventManager.on(
      { el: dgLayersElement, type: 'wheel DOMMouseScroll' },
      (evt: WheelEvent) => {
        const targetElement = evt.target as HTMLElement;
        const el = targetElement.closest(layerSelector) as HTMLElement;
        if (el == null) return;

        const delta = evt.deltaY;

        const atTop = el.scrollTop === 0;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight;

        evt.stopPropagation();

        if ((delta < 0 && atTop) || (delta > 0 && atBottom)) {
          evt.preventDefault();
        }

        return true;
      },
      { passive: false },
    );
  }

  /**
   * set focus in
   *
   * @public
   * @param {Event} e event
   */
  public setGridFocusIn(e?: Event) {
    if (e) {
      const targetElement = e.target as HTMLElement;

      if (
        targetElement.closest('.dg-empty-overlay') != null
        || (targetElement.closest('.dg-body') == null && targetElement.closest('.dg-layers') == null)
      ) {
        this.hideLayer();
      }
    }

    const clicked = (e?.target as HTMLElement | undefined)?.closest('.dg-cell') as HTMLElement | null;
    const cell = clicked ?? this.body?.getStartCellElement();
    const col = cell?.dataset.cellPosition?.split(',')[1];
    const field = this.cfg.currentFields[col === undefined ? this.cfg.selection.startCell.startCol : Number(col)];
    const target = field && !field.$isAside && isFieldEditable(this.cfg, field) ? this.gridKeyInput : this.gridFocusTarget;
    if (target === this.gridKeyInput && cell) {
      // 입력 커서를 선택 셀과 같은 위치에 둔다. transform 배율도 좌표에 반영한다.
      const root = this.gridKeyInput.offsetParent as HTMLElement;
      if (root) {
        const rect = root.getBoundingClientRect();
        const cellRect = cell.getBoundingClientRect();
        const scaleX = rect.width / root.offsetWidth || 1;
        const scaleY = rect.height / root.offsetHeight || 1;
        this.gridKeyInput.style.left = `${Math.max(0, (cellRect.left - rect.left) / scaleX)}px`;
        this.gridKeyInput.style.top = `${Math.max(0, (cellRect.top - rect.top) / scaleY)}px`;
      }
    }
    if (document.activeElement !== target) {
      target.focus({ preventScroll: true });
    }

    this.cfg.focus = true;
  }

  /**
   * grid focus out
   *
   * @public
   * @param {Event} e event
   */
  public setGridFocusOut(e?: Event) {
    if (!this.cfg.focus) return;

    if (!e) {
      this.cfg.focus = false;
      this.hideLayer();
      return;
    }

    if ((e as MouseEvent).button !== 2) {
      let targetElement;
      if (e.type.startsWith('focus')) {
        targetElement = (e as FocusEvent).relatedTarget as HTMLElement;
      } else {
        targetElement = e.target as HTMLElement;
      }

      if (targetElement?.closest('.dg-hidden-layers') !== null) {
        const outerLayerElement = targetElement.closest('.dg-outer-layer') as HTMLElement;

        if (outerLayerElement?.dataset.gridLayerId === this.$instanceId) {
          // 입력란이 있는 다이얼로그 레이어와 편집 입력의 포커스를 지켜야 하는 레이어(autocomplete 목록)는 포커스를 그대로 둔다.
          if (outerLayerElement.classList.contains('dg-dialog-layer')) return;

          requestAnimationFrame(() => {
            if (!this.destroyed) this.setGridFocusIn();
          });
          return;
        }
      }

      this.cfg.focus = false;
      this.hideLayer();
    }
  }

  public openLayer(layerElement: HTMLElement, updatePosition?: () => void) {
    layerElement.style.display = 'block';
    this.cfg.isOpenLayer = true;

    if (!this.openLayers.includes(layerElement)) this.openLayers.push(layerElement);
    if (updatePosition) {
      this.layerPositions.set(layerElement, updatePosition);
      updatePosition();
    } else this.layerPositions.delete(layerElement);
  }

  public hideLayer(hideElement?: HTMLElement | string) {
    if (hideElement !== 'all') {
      if (ALL_INSTANCE.size > 1) {
        ALL_INSTANCE.forEach((grid, id) => {
          // 이 그리드를 레이어 안에 품고 있는 상위 그리드는 포커스를 유지한다(레이어가 닫히지 않게 한다).
          if (id !== this.$instanceId && !this.isChildGridOf(grid)) {
            grid.setGridFocusOut();
          }
        });
      }
    }

    if (this.openLayers.length < 1) return;

    if (hideElement) {
      let checkLayerClass;
      if (hideElement === 'vscroll' || hideElement === 'hscroll') {
        checkLayerClass = FIELD_LAYER_CLASS;
      }

      for (let idx = this.openLayers.length - 1; idx >= 0; idx--) {
        const layerElement = this.openLayers[idx];

        if (checkLayerClass && layerElement.classList.contains(checkLayerClass)) {
          this.layerPositions.delete(layerElement);
          layerElement.style.display = 'none';
          this.openLayers.splice(idx, 1);
        } else if (hideElement === layerElement) {
          this.layerPositions.delete(layerElement);
          layerElement.style.display = 'none';
          this.openLayers.splice(idx, 1);
          break;
        }
      }
      this.cfg.isOpenLayer = this.openLayers.length > 0;

      return;
    }

    this.cfg.isOpenLayer = false;
    this.layerPositions.clear();

    for (let idx = this.openLayers.length - 1; idx >= 0; idx--) {
      const layerElement = this.openLayers[idx];

      layerElement.style.display = 'none';

      this.openLayers.splice(idx, 1);
    }

    this.cfg.activeComponent = '';
  }

  /**
   * resize event
   *
   * @private
   */
  private initResizeEvent() {
    const opts = this.opts;
    const threshold = opts.windowResizeDelay ?? 50;

    const el = this.gridElement;

    const autoSize = opts.width === 'auto' || opts.height === 'auto';
    if (autoSize && typeof ResizeObserver !== 'undefined') {
      const mainElement = el.getElement();
      const resizeObserver = new ResizeObserver(() => {
        this.resize(el);
      });
      resizeObserver.observe(mainElement);
      this.resizeObserver = resizeObserver;
    }
    // 그리드 크기가 같아도 브라우저 확대 시 셀과 레이어의 위치가 달라질 수 있습니다.
    const deferredResize = debounce(() => this.resize(el), threshold);
    const handler = () => {
      // 변경할 레이어가 없는 고정 크기 그리드는 타이머도 예약하지 않습니다.
      if (this.layerPositions.size > 0 || (autoSize && !this.resizeObserver)) deferredResize();
    };
    this.cancelWindowResize = deferredResize.cancel;
    this.windowResizeHandler = handler;
    window.addEventListener('resize', handler);
  }

  /**
   * resize event 처리
   *
   * @param el grid element
   */
  public resize(el: DaraElement) {
    if (this.destroyed || this.resizeFrame !== null) return;
    const initGridSize = this.initGridSize;

    const isWidthResize = initGridSize.width < 0;
    const isHeightResize = initGridSize.height < 0;
    const disableVerticalScroll = this.cfg.disableVerticalScroll;
    // observer와 window의 알림을 프레임당 한 번으로 합칩니다.
    this.resizeFrame = requestAnimationFrame(() => {
      this.resizeFrame = null;
      if (this.destroyed) return;
      if (!isVisible(el.getElement())) return;

      const newOffset = {
        width: isWidthResize ? (disableVerticalScroll ? el.clientWidth() : el.width()) : initGridSize.width,
        height: isHeightResize ? el.height() : initGridSize.height,
      };

      if (this.currentSize.height !== newOffset.height || this.currentSize.width !== newOffset.width) {
        this.setSize(newOffset.width, newOffset.height, true);
        if (this.toolbar) {
          this.toolbar.resizeArrowVisibility();
        }
      }
      for (const [layer, updatePosition] of this.layerPositions) {
        if (layer.isConnected && layer.style.display !== 'none') updatePosition();
      }
    });
  }

  /**
   * grid size 및 field 정보 계산
   */
  public calculation() {
    this.structureBuilder.buildFields();
    this.cfg.dataManager.setItems(this.opts.items);

    this.setSize(this.initGridSize.width, this.initGridSize.height, false);
    this.structureBuilder.calcGridDimension();

    this.calcBody();
  }

  public calcBody() {
    this.structureBuilder.calculateBodyLayout(this.currentSize.width, this.currentSize.height);
  }

  /**
   * main element
   *
   * @public
   * @returns {DaraElement} main element
   */
  public getMainElement() {
    return this.mainElement;
  }

  /**
   * 이 그리드 안(검색 패널 등)에 넣을 하위 그리드를 만든다. 만든 쪽에서 destroy 해야 한다.
   */
  public createChildGrid(element: HTMLElement, options: Partial<GridOptions>): DaraGrid {
    const GridClass = this.grid.constructor as new (el: HTMLElement, opts: GridOptions) => DaraGrid;
    const beforeParent = setCreatingParentGrid(this);
    try {
      return new GridClass(element, options as GridOptions);
    } finally {
      setCreatingParentGrid(beforeParent);
    }
  }

  /** 이 그리드가 grid 의 레이어 안에 만들어진 하위 그리드인지 여부 */
  private isChildGridOf(grid: GridMain): boolean {
    for (let parent = this.parentGrid; parent; parent = parent.parentGrid) {
      if (parent === grid) return true;
    }
    return false;
  }

  public getDataSearch() {
    return this.dataSearch;
  }

  /**
   * body object
   *
   * @public
   * @returns {Body} body object
   */
  public getBody() {
    return this.body;
  }

  public getStructureBuilder() {
    return this.structureBuilder;
  }

  /**
   * contextmenu object
   *
   * @returns {ContextMenu}
   */
  public getContextMenu() {
    return this.contextMenu;
  }

  /**
   * summary object
   *
   * @public
   * @returns {Summary}
   */
  public getSummary() {
    return this.summary;
  }

  /**
   * footer object
   *
   * @public
   * @returns {Footer}
   */
  public getFooter() {
    return this.footer;
  }

  /**
   * header object
   *
   * @public
   * @returns {Header} header object
   */
  public getHeader() {
    return this.header;
  }

  /**
   * scroll object
   *
   * @public
   * @returns {Scroll} object
   */
  public getScroll() {
    return this.scroll;
  }

  public getCurrentSize() {
    return this.currentSize;
  }

  /**
   * set size
   *
   * @public
   * @param {?number} [width] 넓이
   * @param {?number} [height] 높이
   */
  public setSize(width: number, height: number, drawFlag = false) {
    this.currentSize = { width, height };

    if (drawFlag) {
      this.resizeDraw();
    }
  }

  resizeDraw() {
    this.calcBody();
    this.refreshBody(false, 'resizeDraw');
  }

  /**
   * cell size 설정
   */
  public fieldResize() {
    this.updateFieldWidth();
  }

  /**
   * update field width
   */
  private updateFieldWidth() {
    const fields = this.cfg.currentFields;
    const headerElement = this.header.getHeaderElement();
    const bodyElement = this.body.getBodyElement();
    const summaryElement = this.summary.getElement();

    const shouldResizeHeader = this.header.isEnabled();
    const shouldResizeBody = this.cfg.dataInfo.rowLength > 0;
    const shouldResizeSummary = this.summary.isEnabled();

    for (let j = 0; j < fields.length; j++) {
      const field = fields[j];

      const selector = `th[data-col-idx="${j}"]`;
      const width = `${field.$width}px`;
      if (shouldResizeHeader) {
        headerElement.find(selector).style.width = width;
      }

      if (shouldResizeBody) {
        bodyElement.find(selector).style.width = width;
      }

      if (shouldResizeSummary) {
        summaryElement.find(selector).style.width = width;
      }
    }
  }

  setElementDimensions() {
    const cfg = this.cfg;
    const dimensions = cfg.dimensions;
    this.mainElement.setHeight(dimensions.mainHeight);
    this.mainElement.findDaraElement('.dg-body').setHeight(dimensions.mainBodyHeight);
    this.layoutElement.css({
      width: `${dimensions.width}px`,
      height: `${dimensions.height}px`,
    });

    const mainSize: Record<string, string> = {};
    if (this.initGridSize.width > 0) {
      mainSize.width = `${dimensions.width}px`;
    }

    if (this.initGridSize.height > 0) {
      mainSize.height = `${dimensions.height}px`;
    }

    this.gridElement.css(mainSize);

    const mainLeftWidth = dimensions.mainLeftWidth;
    const mainCenterWidth = dimensions.mainCenterWidth;
    const mainRightWidth = dimensions.mainRightWidth;

    this.header.setGridPanelWidth(mainLeftWidth, mainCenterWidth, mainRightWidth);
    this.body.setGridPanelWidth(mainLeftWidth, mainCenterWidth, mainRightWidth);
    this.summary.setGridPanelWidth(mainLeftWidth, mainCenterWidth, mainRightWidth);

    this.changeScrollMode();
  }

  /**
   * change scroll mode
   *
   */
  private changeScrollMode() {
    const cfg = this.cfg;
    const scrollbarSize = cfg.scrollbarSize;
    const scrollMode = (cfg.scroll.enabledHorizontal ? 1 : 0) + (cfg.scroll.enabledVertical ? 2 : 0);

    const mainPanelStyle = this.mainElement.find('.dg-panels').style;

    mainPanelStyle.removeProperty('height');
    mainPanelStyle.removeProperty('width');

    if (cfg.scroll.enabledHorizontal) {
      mainPanelStyle.height = `calc(100% - ${scrollbarSize}px)`;
    }

    if (cfg.scroll.enabledVertical) {
      mainPanelStyle.width = `calc(100% - ${scrollbarSize}px)`;
    }

    if (scrollMode === 0) {
      this.mainElement.removeAttr('data-scroll');
    } else {
      this.mainElement.setAttr({ 'data-scroll': SCROLL_MODE[scrollMode] });
    }
  }

  /**
   * set data
   *
   * @param {any[]} items
   */
  public setItems(items: any[]) {
    this.cancelTreeLoad();
    this.cfg.dataManager.setItems(items);
    this.header?.setCheckboxStyle('none');

    this.scroll.moveVerticalScroll({ rowIdx: 0 });
    this.refreshBody(true, 'setItems');
  }

  public refreshBody(drawFlag: boolean, mode: string) {
    this.scroll.calculate();
    this.setElementDimensions();
    this.fieldResize();

    if (drawFlag) {
      this.getBody().dataDraw(`refreshBody-${mode}`);
      return;
    }

    if (mode === 'resizeDraw') {
      const scroll = this.cfg.scroll;

      if (
        scroll.before.startIdx !== scroll.startIdx
        || scroll.before.viewRow !== scroll.viewRow
        || scroll.before.startCol !== scroll.startCol
        || scroll.before.endCol !== scroll.endCol
      ) {
        this.getBody().dataDraw(`refreshBody-${mode}`);
      }
    }
  }

  /**
   * 데이터를 추가
   *
   * @param items - 추가할 행 데이터 배열
   * @param addOpts - 행 추가 위치 및 대상에 대한 옵션
   * @returns void
   */
  public addItems(items: any[], addOpts?: AddRowOptions) {
    const rowIdx = this.cfg.dataManager.addItems(items, addOpts, ItemStatusMap.READ);

    if (rowIdx > -1) {
      this.scroll.moveVerticalScroll({ rowIdx, drawFlag: false });
      this.getBody().dataDraw('refreshBody-addItems');
    }
  }

  /**
   * 서버에서 받은 데이터를 목록 끝에 붙입니다(infinite 페이징). 스크롤 위치는 유지하고 Undo 이력은 남기지 않습니다.
   *
   * @param items 추가할 행 데이터 배열
   */
  public appendItems(items: any[]) {
    const dataManager = this.cfg.dataManager;

    if (dataManager.appendItems(items) > -1) {
      this.refreshBody(true, 'appendItems');
      this.refreshCheckboxStyle();
    }
  }

  /**
   * 새로운 item을 Grid에 추가합니다.
   *
   * item을 데이터 매니저에 추가하면서 신규 생성 상태(CREATE)를 설정하고,
   * 정상적으로 추가된 경우 해당 row 위치로 스크롤을 이동한 후 body를 갱신합니다.
   *
   * @param item 추가할 item
   * @param addOpts item 추가 옵션
   */
  public createItem(item: any, addOpts?: AddRowOptions) {
    const rowIdx = this.cfg.dataManager.createItem(item, addOpts);

    if (rowIdx > -1) {
      this.scroll.moveVerticalScroll({ rowIdx, drawFlag: false });
      this.getBody().dataDraw('refreshBody-addItems');
    }
  }

  /**
   * item을 삭제
   *
   * @param {RowId[]} ids rowId
   */
  public removeItems(ids: RowId[]) {
    const cfg = this.cfg;

    cfg.dataManager.removeItems(ids);
    this.refreshBody(true, 'removeItems');
  }

  /**
   * 삭제 표시(soft 삭제)를 풀고 화면을 갱신
   *
   * @param {RowId[]} ids rowId
   * @returns 실제로 풀린 행 ID 배열
   */
  public restoreItems(ids: RowId[]): RowId[] {
    const restoredIds = this.cfg.dataManager.restoreItems(ids);

    if (restoredIds.length > 0) this.refreshBody(true, 'restoreItems');

    return restoredIds;
  }

  /**
   * all items clear
   *
   * @public
   */
  public clearItems() {
    this.setItems([]);
  }

  /**
   * get checked items
   *
   * @param names filed names
   * @returns {array} checked item array
   */
  public getCheckedItems(names?: string | string[] | undefined) {
    return collectCheckedItems(this.cfg.dataManager, names);
  }

  /**
   * get check items
   *
   * @public
   * @param {string} name field name
   * @returns {*} name 값만 리턴
   */
  public getCheckedItemByName(name: string) {
    return this.getBody().getCheckedItemByName(name);
  }

  public getCheckedIds() {
    return this.getBody().getCheckedItemByName(ROW_FIELD.ID);
  }

  /**
   * all check
   *
   * @public
   * @param {boolean} checked
   */
  public setAllCheckedItems(checked: boolean) {
    if (!this.cfg.isRowAllowMultiSelect) throw new Error('The allowMultiSelect option does not support methods.');
    this.getHeader().setAllCheckItem(checked);
  }

  /**
   * name value item check
   *
   * @public
   * @param {string} name field name
   * @param {*} values field value
   */
  public setCheckedItemByValue(name: string, values: any) {
    this.getBody().setCheckedItemByValue(name, values);
  }

  /**
   * add check item
   *
   * @public
   * @param {string} name field name
   * @param {*} values field value
   */
  public addCheckedItemByValue(name: string, values: any) {
    if (!this.cfg.isRowAllowMultiSelect) throw new Error('The allowMultiSelect option does not support methods.');
    this.getBody().addCheckedItemByValue(name, values);
  }

  /**
   * un checked
   *
   * @public
   * @param {string} name field name
   * @param {*} values field values
   */
  public unCheckedItemByValue(name: string, values: any) {
    this.getBody().unCheckedItemByValue(name, values);
  }

  /**
   * 변경된 아이템 얻기
   */
  public getChangedItems() {
    return this.cfg.dataManager.getChangedItems();
  }

  /**
   * 그리드 테마를 변경합니다.
   *
   * @param themeName - 변경할 테마 이름 (예: 'light', 'dark').
   *                    생략하거나 빈 값이면 그리드별 테마 지정을 해제한다.
   *                    (해제되면 상위 요소의 data-daracl-theme 속성, 없으면 기본 테마를 따른다.)
   */
  public setTheme(themeName?: ThemeType | '') {
    applyGridTheme(this.cfg, this.layoutElement, themeName);
  }

  /**
   * 그리드 스타일 변경
   *
   *  BodyStyle 스타일
   *  ex) default, striped, borderless, list
   *
   * @param styleName 적용할 그리드 스타일
   *
   */
  public setGridStyle(styleName: BodyStyle) {
    applyBodyStyle(this.layoutElement, styleName);
  }

  /**
   * tree 확장
   * @param id id
   */
  public expandRow(id: RowId) {
    const cfg = this.cfg;
    cfg.dataManager.expandRow(id);

    const dataManager = cfg.dataManager;
    if (dataManager instanceof TreeDataManager && dataManager.needsLoad(id)) {
      void this.loadTreeChildren(id);
    }
  }

  /**
   * 트리 노드 펼침/접힘. 아직 로드하지 않은 지연 로딩 노드는 하위 노드를 불러온 뒤 펼친다.
   * @param id 행 ID
   */
  public toggleTreeRow(id: RowId): void {
    const dataManager = this.cfg.dataManager;
    if (!(dataManager instanceof TreeDataManager)) return;

    if (dataManager.needsLoad(id)) {
      void this.loadTreeChildren(id);
      return;
    }

    // 로딩 중에는 펼침 상태를 바꾸지 않는다.
    if (dataManager.getLoadState(id) === 'loading') return;

    dataManager.toggleRow(id);
    this.refreshBody(true, 'treeExpander');
  }

  /**
   * tree.lazyLoad로 하위 노드를 불러와 부모 노드에 추가한다.
   * @param id 부모 행 ID
   * @returns 로드·추가에 성공하면 true
   */
  public async loadTreeChildren(id: RowId): Promise<boolean> {
    const dataManager = this.cfg.dataManager;
    const lazyLoad = this.opts.tree?.lazyLoad;
    if (!(dataManager instanceof TreeDataManager) || !lazyLoad) return false;
    if (dataManager.getLoadState(id) === 'loading') return false;

    const item = dataManager.getRowItem(id);
    if (!item) return false;

    if (!this.treeLoadController) this.treeLoadController = new AbortController();
    const signal = this.treeLoadController.signal;
    const generation = this.treeLoadGeneration;

    dataManager.setLoadState(id, 'loading');
    this.refreshBody(true, 'treeLoading');

    try {
      const children = await Promise.resolve().then(() => lazyLoad(item, signal));
      // setItems·destroy 이후 도착한 응답은 버린다.
      if (this.destroyed || generation !== this.treeLoadGeneration) return false;

      const appended = dataManager.appendChildren(id, children);
      this.refreshBody(true, 'treeLoaded');
      return appended;
    } catch (e) {
      if (this.destroyed || generation !== this.treeLoadGeneration) return false;

      console.error('[DaraGrid] tree lazyLoad failed', e);
      dataManager.setLoadState(id, 'error');
      this.refreshBody(true, 'treeLoadError');
      return false;
    }
  }

  /** 진행 중인 트리 지연 로딩 요청을 취소하고 이후 도착하는 응답을 무시한다. */
  private cancelTreeLoad() {
    this.treeLoadGeneration++;
    this.treeLoadController?.abort();
    this.treeLoadController = null;
  }

  public expandAll() {
    const dataManager = this.cfg.dataManager;
    if (dataManager instanceof TreeDataManager) {
      dataManager.expandAll();
      this.refreshBody(true, 'expandAll');
    }
  }

  public collapseAll() {
    const dataManager = this.cfg.dataManager;
    if (dataManager instanceof TreeDataManager) {
      dataManager.collapseAll();
      this.refreshBody(true, 'collapseAll');
    }
  }

  public setPaging(paging: PagingInfo) {
    this.opts.paging = paging;
    this.cfg.paging = paging;
    if (this.footer) {
      this.footer.setPagingTemplate(paging);
    }
  }

  /**
   * 헤더 전체 체크박스를 현재 체크 상태에 맞춥니다. 행이 추가돼 체크된 행의 비율이 바뀐 뒤에 호출합니다.
   * 체크된 행이 없으면 계산하지 않고 'none'으로 둡니다.
   */
  private refreshCheckboxStyle() {
    const dataManager = this.cfg.dataManager;

    if (dataManager.getCheckedCount() === 0) {
      this.header?.setCheckboxStyle('none');
      return;
    }

    const detailItems = dataManager.getViewItems().filter((item) => !item.groupRowType);
    const checkedCount = detailItems.filter((item) => dataManager.isItemChecked(item.id)).length;
    this.header?.setCheckboxStyle(getCheckboxMode(checkedCount, detailItems.length));
  }

  /**
   * infinite 페이징의 다음 페이지 조회 조건을 확인합니다.
   *
   * @param idleScroll 스크롤 위치가 바뀌지 않은 입력(이미 끝에서 더 스크롤)이면 true
   */
  public checkLoadMore(idleScroll = false) {
    this.remote?.checkLoadMore(idleScroll);
  }

  public getToolbar() {
    return this.toolbar;
  }

  /**
   * toolbar value
   * @returns [] toolbar value
   */
  public getToolbarValues() {
    return this.toolbar.getValues();
  }

  public setToolbarValues(val: Record<string, unknown>) {
    return this.toolbar.setValues(val);
  }

  /**
   * 화면 구성 요소(뷰·이벤트·observer·DOM)를 정리한다. 데이터와 인스턴스 등록 정보는 유지한다.
   */
  private disposeView() {
    if (this.resizeFrame !== null) {
      cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = null;
    }
    this.cancelWindowResize?.();
    this.layerPositions.clear();
    this.openLayers.length = 0;

    const cfg = this.cfg;

    this.dataSearch?.destroy();
    this.scroll?.destroy();
    this.toolbar?.destroy();
    this.body.destroy();
    this.contextMenu?.destroy();
    // 렌더러가 그리드 바깥에 만든 요소(툴팁 등)를 정리한다.
    cfg.allFieldMap.forEach((field) => {
      field.$renderer?.destroy();
      field.$editRenderer?.destroy();
    });
    cfg.eventManager.destroy();

    const el = this.gridElement.getElement();

    if (this.resizeObserver) {
      this.resizeObserver.unobserve(el);
      this.resizeObserver.disconnect();
    }
    if (this.windowResizeHandler) {
      window.removeEventListener('resize', this.windowResizeHandler);
    }

    while (el.firstChild) {
      if (typeof el.firstChild.remove === 'function') {
        el.firstChild.remove(); // DOM에서 제거
      } else {
        el.removeChild(el.firstChild);
      }
    }
  }

  /**
   * 필드 구성(표시 여부·순서·너비)과 왼쪽 고정 컬럼 수를 바꾸고 화면 구조를 다시 만든다.
   * 행 데이터, 행 상태(추가·수정·삭제), 정렬·검색 결과, 변경 이력은 유지하고 선택 영역과 스크롤 위치는 초기화한다.
   *
   * @param fields 새 필드 구성. 숨길 필드는 hidden: true 로 둔다.
   * @param fixedLeftIndex 왼쪽에 고정할 컬럼 수
   * @param widthOpts.widths 필드명별로 지정할 컬럼 너비(px). 헤더를 끌어 조절한 것과 같이 그대로 적용한다.
   * @param widthOpts.keepWidths 화면에 남는 컬럼의 현재 너비를 유지할지 여부. 기본값은 너비를 조절한 적이 있거나 widths 를 준 경우 true
   */
  public rebuildFields(
    fields: FieldItem[],
    fixedLeftIndex: number,
    widthOpts: { widths?: Record<string, number>; keepWidths?: boolean; fixedRightIndex?: number } = {},
  ) {
    if (this.destroyed) return;

    const cfg = this.cfg;
    const opts = this.opts;

    const widths = widthOpts.widths ?? {};
    const keepWidths = widthOpts.keepWidths ?? (cfg.isHeaderResize || Object.keys(widths).length > 0);
    const beforeWidths = new Map<string, number>();
    if (keepWidths) {
      for (const field of cfg.currentFields) {
        if (!field.$isAside) beforeWidths.set(field.name, field.$width);
      }
    }

    // 툴바를 쓰지 않으면 툴바 렌더러가 없으므로 값을 옮기지 않는다.
    const toolbarValues = opts.toolbar.enabled ? this.getToolbarValues() : undefined;
    const searchState = this.dataSearch.getState();

    this.hideLayer('all');
    this.disposeView();

    opts.fields = fields;
    opts.fixedLeftIndex = fixedLeftIndex;
    if (widthOpts.fixedRightIndex !== undefined) opts.fixedRightIndex = widthOpts.fixedRightIndex;

    // 필드 구성에 따라 달라지는 내부 상태를 초기화한다.
    cfg.allFieldMap.clear();
    cfg.fixedLeftIndex = Math.max(opts.fixedLeftIndex, 0);
    cfg.fixedRightIndex = Math.max(opts.fixedRightIndex, 0);
    cfg.scroll = initScrollInfo();
    cfg.edit = initEditInfo();
    cfg.template = {};
    cfg.cellWidths = [];
    cfg.summary.heights = [];
    cfg.isHeaderResize = false;
    cfg.isOpenLayer = false;

    this.initElement();

    this.structureBuilder.buildFields();

    if (keepWidths) {
      // 헤더를 끌어 조절한 것과 같은 상태로 두어 너비를 다시 나누지 않게 한다.
      for (const field of cfg.currentFields) {
        if (field.$isAside) continue;
        const width = widths[field.name] ?? beforeWidths.get(field.name);
        if (width !== undefined) field.$width = width;
      }
      cfg.isHeaderResize = true;
    }

    this.setSize(this.initGridSize.width, this.initGridSize.height, false);
    this.structureBuilder.calcGridDimension();
    this.calcBody();

    this.initMainView();
    this.initEvent();

    if (toolbarValues) this.setToolbarValues(toolbarValues);
    this.dataSearch.restoreState(searchState);
  }

  public destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.cancelTreeLoad();
    this.remote?.destroy();
    const gridElement = this.gridElement;
    const uid = this.$instanceId;

    this.disposeView();

    gridElement.removeAttr(INSTANCE_ATTR_KEY);
    gridElement.getElement().style.cssText = this.orginStyle;

    ALL_INSTANCE.delete(uid);

    // 마지막 인스턴스가 해제되면 document 전역 리스너도 제거합니다.
    if (ALL_INSTANCE.size === 0 && INIT_GRID_GLOBAL_EVNET) {
      document.removeEventListener('pointerdown', GridMain.globalPointerDownHandler);
      INIT_GRID_GLOBAL_EVNET = false;
    }
  }
}

function getGridTemplate() {
  // 파일 상단 추가
  const GRID_TEMPLATE = document.createElement('template');

  GRID_TEMPLATE.innerHTML = html`
    <div class="daracl-grid">
      <div class="dg-layers"></div>
      <div class="dg-viewport">
        <input type="text" class="dg-text-editor" inputmode="none" />
        <div class="dg-focus-target" tabindex="-1"></div>
        <div class="dg-layout" style="user-select:none;touch-action:manipulation;">
          <div class="dg-toolbar dg-select" role="presentation">
            <div class="dg-toolbar-scroll"></div>
            <div class="dg-toolbar-arrow dg-noselect">
              <button type="button" class="dg-button" data-direction="left">${ALL_ICONS.scrollLeft}</button>
              <button type="button" class="dg-button" data-direction="right">${ALL_ICONS.scrollRight}</button>
            </div>
          </div>

          <div class="dg-main" data-scroll="none">
            <div class="dg-panels">
              <div class="dg-panel dg-header">
                <div class="dg-region" data-region="left"></div>
                <div class="dg-region" data-region="center"></div>
                <div class="dg-region" data-region="right"></div>
              </div>

              <div class="dg-panel dg-body">
                <div class="dg-region" data-region="left"></div>
                <div class="dg-region" data-region="center"></div>
                <div class="dg-region" data-region="right"></div>

                <div class="dg-empty-overlay">
                  <span class="dg-empty-message">
                    <i class="dg-icon-info"></i>
                    <span class="empty-text"></span>
                  </span>
                </div>

                <div class="dg-drop-indicator"></div>
              </div>

              <div class="dg-panel dg-summary">
                <div class="dg-region" data-region="left"></div>
                <div class="dg-region" data-region="center"></div>
                <div class="dg-region" data-region="right"></div>
              </div>
            </div>

            <div class="dg-resize-helper"></div>

            <div class="dg-scroll-container">
              <div class="dg-scroll dg-vertical">
                <div class="dg-scroll-track"></div>
                <div class="dg-scroll-thumb"></div>
                <div class="dg-scroll-button" data-dg-mode="up" style="top:0px;">${ALL_ICONS.scrollUp}</div>
                <div class="dg-scroll-button" data-dg-mode="down" style="bottom:0px;">${ALL_ICONS.scrollDown}</div>
              </div>

              <div class="dg-scroll dg-horizontal">
                <div class="dg-scroll-track"></div>
                <div class="dg-scroll-thumb"></div>
                <div class="dg-scroll-button" data-dg-mode="left" style="left:0px;">${ALL_ICONS.scrollLeft}</div>
                <div class="dg-scroll-button" data-dg-mode="right" style="right:0px;">${ALL_ICONS.scrollRight}</div>
              </div>
              <div class="dg-scroll-corner"></div>

              <div class="dg-paste-container">
                <textarea class="dg-paste-area"></textarea>
              </div>
            </div>
          </div>

          <div class="dg-footer" role="presentation">
            <span class="dg-status">
              <span class="dg-selection-status"></span>
            </span>

            <span class="dg-paging"></span>

            <span class="dg-paging-info"></span>
          </div>
        </div>
      </div>
    </div>
  `;
  return GRID_TEMPLATE;
}
