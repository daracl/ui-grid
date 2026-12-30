import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { ValidResult } from '@t/ValidResult';
import type { GridMain } from '@/view/GridMain';
import { FIELD_LAYER_CLASS, HIDDEN_ELEMENT_SELECTOR } from '@/constants';
import { getElementRect, getLayerElement } from '@/util/domUtils';
import { eventCodeValue, isEnter } from '@/util/eventUtils';
import { valuesLabelKey, valuesValueKey } from '@/util/gridUtils';
import { getDropdownMoveIndex, normalizeChoiceOptions, setDropdownActiveItem } from '@/util/rendererUtils';
import { debounce, isArray, isFunction, replaceXss } from '@/util/utils';
import { TextAbstractRenderer } from './TextAbstractRenderer';

/** 추천 목록에 한 번에 보여 줄 기본 개수 */
const DEFAULT_MAX_ITEMS = 20;

/** 목록과 화면 가장자리 사이에 남기는 여백(px) */
const MENU_MARGIN = 2;

/** 목록 콜백 호출을 미루는 기본 시간(ms) */
const DEFAULT_DELAY = 200;

/**
 * autocomplete edit renderer
 *
 * 입력한 글자가 들어 있는 항목을 추천 목록으로 보여 준다. 목록에서 고른 항목의 label 을 값으로 저장한다.
 * 목록에 없는 값도 입력할 수 있고, `autocomplete.strict` 를 켜면 목록(배열)에 있는 값만 받는다.
 *
 * @class AutocompleteRenderer
 * @typedef {AutocompleteRenderer}
 * @extends {TextAbstractRenderer}
 */
export class AutocompleteRenderer extends TextAbstractRenderer {
  private menuElement: HTMLElement;
  private readonly labelKey: string;
  private readonly valueKey: string;
  private readonly minLength: number;
  private readonly maxItems: number;
  private readonly strict: boolean;

  /** 목록이 배열일 때의 전체 label */
  private staticLabels: string[] | null = null;

  /** 지금 목록에 보이는 label */
  private suggestions: string[] = [];

  /** 키보드로 가리키는 목록 index(-1: 없음) */
  private activeIndex = -1;

  /** 바깥 스크롤을 지켜보는 중인지 여부 */
  private scrollWatching = false;

  /** 마지막으로 목록을 만든 입력어(null: 이번 편집에서 아직 없음) */
  private lastKeyword: string | null = null;

  /** 늦게 도착한 이전 조회 결과를 버리기 위한 요청 순번 */
  private requestSeq = 0;

  private readonly requestSuggestions: (keyword: string, seq: number) => void;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);

    const rendererInfo = this.field.editRenderer;
    const options = rendererInfo.autocomplete ?? {};

    this.labelKey = valuesLabelKey(rendererInfo);
    this.valueKey = valuesValueKey(rendererInfo);
    this.minLength = Math.max(options.minLength ?? 1, 0);
    this.maxItems = Math.max(options.maxItems ?? DEFAULT_MAX_ITEMS, 1);
    this.strict = options.strict ?? false;

    const list = rendererInfo.listItem?.list;

    if (isArray(list)) {
      this.staticLabels = this.toLabels(list);
    }

    // 목록 콜백(서버 조회 등)은 입력이 잠시 멈춘 뒤에 한 번만 부른다.
    this.requestSuggestions = debounce((keyword: string, seq: number) => {
      const listCallback = this.field.editRenderer.listItem?.list;

      if (!this.isCurrentRequest(seq) || !isFunction(listCallback)) return;

      listCallback({ ...this.cellInfo, keyword }, (items: any[]) => {
        if (!this.isCurrentRequest(seq)) return;

        this.showSuggestions(this.toLabels(items ?? []));
      });
    }, Math.max(options.delay ?? DEFAULT_DELAY, 0));
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.textRender(cellInfo, element, 'text');
    // 편집을 새로 시작하면 입력어가 같아도 목록을 다시 만든다.
    this.lastKeyword = null;
    this.updateSuggestions();
  }

  initEvt(editElement: HTMLElement, item: any) {
    const { eventManager } = this.gridMain.config();

    eventManager.on({ el: editElement, type: 'input' }, () => {
      this.updateSuggestions();
    });

    // 목록 이동·선택은 기본 Enter(확정) 처리보다 먼저 받는다.
    eventManager.on({ el: editElement, type: 'keydown' }, (e: KeyboardEvent) => {
      if (!this.isMenuOpen()) return;

      const code = eventCodeValue(e);

      // 한글 조합 중에 누른 방향키도 받는다. 조합이 끝나며 오는 input 은 입력어가 같아 목록을 다시 만들지 않는다.
      if (code === 'ArrowDown' || code === 'ArrowUp') {
        this.setActiveIndex(getDropdownMoveIndex(this.suggestions, this.activeIndex, code) ?? -1);

        // 입력 커서가 움직이지 않게 한다.
        return false;
      }

      // 가리키는 항목이 있으면 그 값으로 바꾼 뒤 기본 Enter 처리가 확정한다.
      if (!e.isComposing && isEnter(e) && this.activeIndex > -1) {
        this.editElement.value = this.suggestions[this.activeIndex];
      }
    });

    super.initEvt(editElement, item);
  }

  /**
   * 값 검증. strict 이면 목록(배열)에 있는 값만 허용한다. 빈 값은 required 규칙이 따로 검사한다.
   */
  valid(value: string): any {
    if (super.valid(value) === false) {
      return false;
    }

    if (!this.strict || this.staticLabels === null || value == null || value === '') {
      return true;
    }

    if (this.staticLabels.includes(String(value))) {
      return true;
    }

    const result: ValidResult = {
      name: this.field.name,
      constraints: [],
      validator: { message: this.language.getMessage('autocomplete.notInList') },
    };

    return !this.showInvalidMessage(result, this.cellElement);
  }

  /** 편집 중이고 가장 최근 요청인지 여부 */
  private isCurrentRequest(seq: number): boolean {
    return this.isShow && seq === this.requestSeq;
  }

  /** 목록 데이터를 중복 없는 label 배열로 바꾼다. */
  private toLabels(items: any[]): string[] {
    if (!isArray(items) || items.length < 1) return [];

    const { list } = normalizeChoiceOptions(items, this.labelKey, this.valueKey);
    const labels = list.map((item) => String(item?.[this.labelKey] ?? '')).filter((label) => label !== '');

    return [...new Set(labels)];
  }

  /** 입력값에 맞는 추천 목록을 갱신한다. */
  private updateSuggestions() {
    const keyword = this.editElement.value;

    // 입력어가 그대로면(한글 조합 확정 등) 다시 조회하지 않고 지금 목록과 가리키는 항목을 유지한다.
    if (keyword === this.lastKeyword) return;

    this.lastKeyword = keyword;

    const seq = ++this.requestSeq;

    if (keyword.length < this.minLength) {
      this.closeMenu();
      return;
    }

    if (this.staticLabels !== null) {
      const search = keyword.toLowerCase();

      this.showSuggestions(this.staticLabels.filter((label) => label.toLowerCase().includes(search)));
      return;
    }

    // 결과가 올 때까지 목록 자리에 로드중 표시를 보여 준다.
    this.suggestions = [];
    this.activeIndex = -1;
    this.openMenu(
      `<div class="dg-dropdown-loading">${replaceXss(this.language.getMessage('autocomplete.loading'))}</div>`,
    );

    this.requestSuggestions(keyword, seq);
  }

  /** 추천 목록을 그린다. 항목이 없으면 닫는다. */
  private showSuggestions(labels: string[]) {
    const suggestions = labels.slice(0, this.maxItems);

    if (suggestions.length < 1) {
      this.closeMenu();
      return;
    }

    const currentValue = this.editElement.value;

    this.suggestions = suggestions;
    this.activeIndex = -1;

    // 입력값과 같은 항목은 dropdown 의 선택 항목처럼 표시한다.
    this.openMenu(
      suggestions
        .map((label, index) => {
          const className = label === currentValue ? 'dg-dropdown-item dg-selected' : 'dg-dropdown-item';

          return `<div data-index="${index}" class="${className}">${replaceXss(label)}</div>`;
        })
        .join(''),
    );
  }

  /** 목록 상자에 내용을 넣고 입력 상자 아래에 연다. */
  private openMenu(html: string) {
    const menuElement = this.getMenuElement();

    menuElement.innerHTML = html;
    menuElement.scrollTop = 0;

    this.gridMain.openLayer(menuElement, this.updateMenuPosition);
    this.watchScroll();
  }

  /** 목록은 그리드 바깥에 있어 화면(viewport) 기준으로 놓는다. 아래 공간이 모자라면 위로 연다. */
  private readonly updateMenuPosition = () => {
    const menuElement = this.menuElement;
    const editElement = this.editElement;

    if (!menuElement || !editElement?.isConnected) return;

    const menuStyle = menuElement.style;
    const rect = getElementRect(editElement);

    menuStyle.maxHeight = '';
    menuStyle.width = `${rect.width}px`;

    const menuHeight = menuElement.offsetHeight;
    const viewHeight = window.innerHeight;
    const viewWidth = window.innerWidth;
    const below = viewHeight - rect.bottom - MENU_MARGIN;
    const above = rect.top - MENU_MARGIN;
    const openUpward = viewHeight > 0 && menuHeight > below && above > below;
    const space = Math.max(openUpward ? above : below, 0);

    // 화면 크기를 알 수 없는 환경에서는 높이를 줄이지 않는다.
    if (viewHeight > 0 && menuHeight > space) menuStyle.maxHeight = `${space}px`;

    const height = viewHeight > 0 ? Math.min(menuHeight, space) : menuHeight;
    const left = viewWidth > 0 ? Math.max(0, Math.min(rect.left, viewWidth - rect.width)) : rect.left;

    menuStyle.top = `${openUpward ? rect.top - height - MENU_MARGIN : rect.bottom}px`;
    menuStyle.left = `${left}px`;
  };

  /** 목록이 열려 있는 동안 바깥 스크롤(페이지·상위 영역)을 따라 위치를 다시 맞춘다. */
  private watchScroll() {
    if (this.scrollWatching) return;

    this.scrollWatching = true;
    window.addEventListener('scroll', this.onOuterScroll, true);
  }

  private unwatchScroll() {
    if (!this.scrollWatching) return;

    this.scrollWatching = false;
    window.removeEventListener('scroll', this.onOuterScroll, true);
  }

  private readonly onOuterScroll = (e: Event) => {
    const menuElement = this.menuElement;

    // 그리드가 목록을 닫았으면(바깥 클릭·그리드 스크롤 등) 더 지켜보지 않는다.
    if (!menuElement?.isConnected || menuElement.style.display === 'none') {
      this.unwatchScroll();
      return;
    }

    // 목록 안의 스크롤은 위치와 무관하다.
    if (e.target === menuElement) return;

    this.updateMenuPosition();
  };

  private getMenuElement(): HTMLElement {
    if (this.menuElement) return this.menuElement;

    const { eventManager } = this.gridMain.config();
    // 그리드 영역에 잘리지 않게 컨텍스트 메뉴처럼 숨김 컨테이너에 만든다.
    // dg-outer-layer 와 gridLayerId 로 이 그리드의 레이어임을 알리고, dg-dialog-layer 로 눌러도 입력 상자의 포커스를 유지한다.
    const menuElement = getLayerElement(
      'div',
      `dg-dropdown-menu dg-autocomplete-menu dg-outer-layer dg-dialog-layer ${FIELD_LAYER_CLASS}`,
      `${this.cellInfo.c}`,
    );

    menuElement.dataset.gridLayerId = this.gridMain.uid();
    (document.querySelector(HIDDEN_ELEMENT_SELECTOR) ?? this.rendererContainer).appendChild(menuElement);
    this.menuElement = menuElement;

    // 목록을 눌러도 입력 상자가 포커스를 잃지 않게 한다(잃으면 입력 중인 글자가 먼저 확정된다).
    eventManager.on({ el: menuElement, type: 'mousedown' }, (e: MouseEvent) => {
      e.preventDefault();
    });

    eventManager.on({ el: menuElement, type: 'click', selector: '.dg-dropdown-item' }, (e: UIEvent) => {
      const label = this.suggestions[Number((e.target as HTMLElement).dataset.index ?? '-1')];

      if (label === undefined || !this.isShow) return;

      this.editElement.value = label;
      this.setChangeValue(e);
    });

    return menuElement;
  }

  private isMenuOpen(): boolean {
    return !!this.menuElement && this.menuElement.style.display !== 'none' && this.suggestions.length > 0;
  }

  private closeMenu() {
    this.suggestions = [];
    this.activeIndex = -1;
    this.unwatchScroll();

    if (this.menuElement && this.menuElement.style.display !== 'none') {
      this.gridMain.hideLayer(this.menuElement);
    }
  }

  private setActiveIndex(index: number) {
    this.activeIndex = index;

    setDropdownActiveItem(this.menuElement, index);
  }

  public destroy(): void {
    this.requestSeq++;
    this.unwatchScroll();
    this.menuElement?.remove();
    this.suggestions = [];
    super.destroy();
  }
}
