import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { TreeDataManager } from '@/service/TreeDataManager';
import type { TreeViewItem } from '@/types/Common';
import type { GridOptions } from '@/types/GridOptions';
import type { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import type { GridMain } from '@/view/GridMain';
import { ROW_FIELD } from '@/constants';
import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { createHTMLElement } from '@/util/domUtils';
import { getCellInfo } from '@/util/gridUtils';

/**
 * tree renderer
 *
 * @typedef {TreeRenderer}
 * @extends {ViewCellRenderer}
 */
export class TreeRenderer extends ViewCellRenderer {
  private readonly treeNodeIconClass;
  private readonly iconState = new WeakMap<HTMLElement, string>();
  private readonly treeDataManager: TreeDataManager;
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);

    const opts = this.gridMain.options();
    this.treeNodeIconClass = opts.tree?.treeNodeIconClass;
    this.treeDataManager = this.cfg.dataManager as TreeDataManager;
  }

  /**
   * 트리 노드를 렌더링합니다.
   * @param cellInfo 셀 정보
   * @param element 셀 엘리먼트
   */
  public measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number {
    return this.measureDomContent(
      item,
      rowIndex,
      (element) => {
        this.renderContent(
          { item, rowIndex, viewItem: cfg.dataManager.getViewItems()[rowIndex] } as CellInfo,
          element,
          true,
        );
      },
      measurement,
    );
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.renderContent(cellInfo, element, false);
  }

  private renderContent(cellInfo: CellInfo, element: HTMLElement, measuring: boolean): void {
    const viewItem = cellInfo.viewItem as TreeViewItem;
    const item = cellInfo.item;
    const renderValue = this.getValue(item);

    // 트리 뎁스/자식/펼침 상태 등은 cellInfo에 있다고 가정
    const depth = viewItem.depth;
    const hasChildren = !viewItem.isLeaf;
    const expanded = viewItem.expanded > 0;

    let contentElement = element.firstElementChild as HTMLElement;

    // 바, 라벨 DOM 가져오기 또는 생성
    let expander = element.querySelector('.dg-cell-content-expander') as HTMLSpanElement;
    let icon = element.querySelector('.dg-cell-content-icon') as HTMLSpanElement;
    let title = element.querySelector('.dg-cell-content-title') as HTMLSpanElement;

    // 처음 생성 시
    if (!contentElement) {
      contentElement = createHTMLElement('div', 'dg-cell-content');

      expander = createHTMLElement('span', 'dg-cell-content-expander dg-icon');
      icon = createHTMLElement('span', 'dg-cell-content-icon dg-icon');
      title = createHTMLElement('span', 'dg-cell-content-title');

      contentElement.appendChild(expander);
      contentElement.appendChild(icon);
      contentElement.appendChild(title);

      element.appendChild(contentElement);

      if (!measuring) this.initExpanderEvent(expander);
    }

    const expanderClassList = expander.classList;
    const iconClassList = icon.classList;
    // 트리 토글(펼침/접힘) 아이콘
    if (hasChildren) {
      iconClassList.remove('dg-file');
      iconClassList.add('dg-folder');
      expanderClassList.remove('dg-invisible');
      expanderClassList.toggle('expanded', expanded);
    } else {
      iconClassList.remove('dg-folder');
      iconClassList.add('dg-file');
      expanderClassList.add('dg-invisible');
    }

    // 지연 로딩 상태 표시
    expanderClassList.toggle('loading', viewItem.loadState === 'loading');
    expanderClassList.toggle('load-error', viewItem.loadState === 'error');

    if (this.treeNodeIconClass) {
      const next = this.treeNodeIconClass(item, renderValue) ?? '';

      const prev = this.iconState.get(icon) ?? '';

      if (prev !== next) {
        if (prev) iconClassList.remove(...prev.split(/\s+/));
        if (next) iconClassList.add(...next.split(/\s+/));

        this.iconState.set(icon, next);
      }
    }

    contentElement.style.paddingLeft = `${depth * 16}px`;

    title.textContent = renderValue;
    this.tooltip(element, renderValue);
  }

  initExpanderEvent(expander: HTMLSpanElement) {
    const cfg = this.cfg;

    cfg.eventManager.on({ el: expander, type: 'pointerdown' }, (e: UIEvent) => {
      const eventElement = e.target as HTMLElement;
      const cellElement = this.getClosestCellElement(eventElement);
      const cellInfo = getCellInfo(cfg, cellElement);

      this.toggle(cellInfo);
      // stopPreventCancel(e);

      // this.click(e, cellElement, cellInfo);
    });
  }

  private toggle(cellInfo: CellInfo) {
    // 지연 로딩 여부 판단과 화면 갱신은 GridMain에서 처리한다.
    this.gridMain.toggleTreeRow(cellInfo.item[ROW_FIELD.ID]);
  }

  public bindEvents(eventType: string, cellInfo: CellInfo, _element: HTMLElement): boolean {
    if (!(this.treeDataManager.getViewItems()[cellInfo.rowIndex] as TreeViewItem).isLeaf) {
      this.toggle(cellInfo);
      return true;
    }

    return false;
  }

  public alignStyle() {
    return TEXT_ALIGN_STYLE.left;
  }

  public supportsEdit() {
    return true;
  }

  public getMinWidth(_cfg: Config, _opts: GridOptions) {
    return 80;
  }
}
