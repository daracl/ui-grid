import type { SearchDirection } from '@/constants';
import type { DaraGrid } from '@/DaraGrid';
import type { SearchMode } from '@/types/Common';
import type { FieldItem } from '@/types/GridField';
import type { FilterCondition, FilterOperatorMap, FilterValueType } from '@/util/filterUtils';
import type { GridMain } from '@/view/GridMain';
import { ALL_SELECT_VALUE, HIDDEN_ELEMENT_SELECTOR, SearchDirectionMap } from '@/constants';
import { createHTMLElement, hasClass } from '@/util/domUtils';
import { isEnter, isEsc } from '@/util/eventUtils';
import { createRowFilter, resolveFilterOperators } from '@/util/filterUtils';
import { html } from '@/util/htmlTemplate';
import { toggleClass } from '@/util/styleUtils';
import { deepCopy, merge, replaceXss } from '@/util/utils';
import { DataSearch } from './DataSearch';

const NUMBER_RENDERER_TYPES = ['number', 'range'];

type PanelTab = 'filter' | 'column';

/** 컬럼 설정 그리드의 한 행. 최상위 필드 하나에 해당한다. */
interface ColumnRow {
  /** 행 ID. columnFields 의 키 */
  key: string;
  label: string;
  visible: boolean;
  /** 하위 필드가 있는 필드는 너비를 바꿀 수 없어 빈 값이다. */
  width: number | string;
  /** 왼쪽 고정. 위쪽 행부터 이어진다. */
  fixedLeft: boolean;
  /** 오른쪽 고정. 아래쪽 행부터 이어진다. 한 행에서 왼쪽 고정과 함께 선택할 수 없다. */
  fixedRight: boolean;
}

type FixedSide = 'fixedLeft' | 'fixedRight';

/** 컬럼 설정 행에 대응하는 필드 정보 */
interface ColumnFieldInfo {
  field: FieldItem;
  isLeaf: boolean;
  /** 패널을 열 때 표시한 너비 */
  initialWidth: number | string;
}

/** 화면 구조를 다시 만들 때 새 검색 객체로 넘기는 상태 */
interface FullSearchState {
  draftFilters: FilterCondition[];
  appliedFilters: FilterCondition[];
  searchText: string;
  defaultFields: FieldItem[];
  defaultFixedLeftIndex: number;
  defaultFixedRightIndex: number;
  activeTab: PanelTab;
  open: boolean;
  panelPosition?: { top: number; left: number };
}

/** 메시지가 등록되지 않았을 때 쓰는 기본 문구 */
const DEFAULT_MESSAGES: Record<string, string> = {
  'search.full.title': '전체 검색',
  'search.full.tab.filter': '필터 조건',
  'search.full.tab.column': '컬럼 설정',
  'search.full.add': '조건 추가',
  'search.full.remove': '조건 삭제',
  'search.full.visible': '표시',
  'search.full.width': '너비',
  'search.full.fixedLeft': '왼쪽 고정',
  'search.full.fixedRight': '오른쪽 고정',
  'search.full.column': '컬럼',
  'search.full.selectColumn': '표시할 컬럼을 하나 이상 선택하세요.',
  'search.full.reset': '초기화',
  'search.full.apply': '적용',
  'search.full.applyClose': '적용 후 닫기',
  'search.full.cancel': '취소',
  'search.full.close': '닫기',
  'search.op.contains': '포함',
  'search.op.notContains': '포함하지 않음',
  'search.op.equals': '같음',
  'search.op.notEquals': '같지 않음',
  'search.op.startsWith': '시작 문자',
  'search.op.endsWith': '끝 문자',
};

const fieldLabel = (field: FieldItem) => String(field.label ?? field.name ?? '');

/** 필드가 차지하는 표시 컬럼 수 */
const leafCount = (field: FieldItem): number => {
  if (field.hidden) return 0;
  const children = field.children;
  if (children && children.length > 0) return children.reduce((sum, child) => sum + leafCount(child), 0);
  return 1;
};

/** 필드 구성이 같은지 비교하기 위한 키 */
const layoutKey = (fields: FieldItem[], fixedLeftIndex: number, fixedRightIndex: number) =>
  `${fields.map((field) => `${field.name ?? field.label}:${field.hidden ? 0 : 1}:${field.width ?? ''}`).join('|')}#${Math.max(fixedLeftIndex, 0)}#${Math.max(fixedRightIndex, 0)}`;

/**
 * full search class
 *
 * 전체 검색어, 여러 컬럼에 걸친 필터 조건(연산자, AND/OR), 컬럼 설정(표시·순서·너비·왼쪽/오른쪽 고정)을 다루는 패널이다.
 * 컬럼 설정은 패널 안의 그리드로 편집한다(행 이동으로 순서 변경).
 * 패널은 그리드 바깥의 숨김 컨테이너(.dg-hidden-layers)에 만들어 헤더를 끌어 화면 어디로든 옮길 수 있다.
 * 필터 조건이 있으면 조건을 만족하는 행만 표시한다.
 *
 * @class FullDataSearch
 * @typedef {FullDataSearch}
 */
export class FullDataSearch extends DataSearch {
  private searchElement: HTMLElement;

  private searchTextElement: HTMLInputElement;
  private matchCountElement: HTMLSpanElement;
  private filterListElement: HTMLElement;
  private headerElement: HTMLElement;
  private columnGridElement: HTMLElement;
  private messageElement: HTMLElement;

  /** 필터 조건에 쓸 수 있는 필드 목록. 숨긴 컬럼도 포함한다. */
  private readonly filterFields: FieldItem[] = [];

  private readonly operators: FilterOperatorMap;

  /** 패널에서 편집 중인 조건 */
  private draftFilters: FilterCondition[] = [];
  /** 그리드에 적용된 조건 */
  private appliedFilters: FilterCondition[] = [];

  /** 컬럼 설정 그리드에 넣을 행. 그리드가 만들어진 뒤에는 그리드의 행이 기준이다. */
  private columnRows: ColumnRow[] = [];
  private readonly columnFields = new Map<string, ColumnFieldInfo>();
  /** 컬럼 설정 그리드. 컬럼 설정 탭을 처음 열 때 만든다. */
  private columnGrid?: DaraGrid;

  /** 헤더를 끌어 옮긴 패널 위치 */
  private panelPosition?: { top: number; left: number };
  /** 패널 이동 중에 document 에 건 리스너를 해제한다. */
  private cancelPanelDrag?: () => void;

  /** 초기화 버튼으로 되돌릴 처음 필드 구성 */
  private defaultFields: FieldItem[];
  private defaultFixedLeftIndex: number;
  private defaultFixedRightIndex: number;

  private activeTab: PanelTab = 'filter';
  /** 화면 구조를 다시 만든 뒤 패널을 다시 열지 여부 */
  private reopenAfterRebuild = false;

  private rowFilter?: (item: any) => string[] | null;
  /** rowFilter 를 만들 때의 대소문자 구분 값 */
  private rowFilterMatchCase = false;

  constructor(gridMain: GridMain) {
    super(gridMain);

    const opts = gridMain.options();

    const collectLeafFields = (fields: FieldItem[]) => {
      for (const field of fields) {
        if (field.children && field.children.length > 0) {
          collectLeafFields(field.children);
        } else if (field.name) {
          this.filterFields.push(field);
        }
      }
    };
    collectLeafFields(opts.fields);

    this.operators = resolveFilterOperators(opts.operators);
    this.defaultFields = deepCopy(opts.fields) as FieldItem[];
    this.defaultFixedLeftIndex = Math.max(opts.fixedLeftIndex, 0);
    this.defaultFixedRightIndex = Math.max(opts.fixedRightIndex, 0);

    this.createTemplate();
  }

  openSearch() {
    const gridMain = this.gridMain;
    const searchElement = this.searchElement;
    const searchStyle = searchElement.style;

    const searchIconElement = gridMain.getHeader().getHeaderElement().find('.dg-search-icon') as HTMLElement | null;

    gridMain.openLayer(searchElement);

    // 헤더를 끌어 옮긴 적이 있으면 그 위치에, 아니면 검색 아이콘 아래에 연다. 위치는 화면(viewport) 기준이다.
    const iconRect = searchIconElement?.getBoundingClientRect();
    const position = this.clampPanelPosition(
      this.panelPosition ?? { top: (iconRect?.bottom ?? 0) + 2, left: (iconRect?.left ?? 0) + 12 },
      !this.panelPosition,
    );

    searchStyle.top = `${position.top}px`;
    searchStyle.left = `${position.left}px`;

    this.initColumnRows();
    this.renderFilterList();
    this.syncColumnGrid(true);
    this.showMessage('');

    this.searchTextElement.focus();

    return true;
  }

  public getState(): FullSearchState {
    return {
      draftFilters: this.draftFilters,
      appliedFilters: this.appliedFilters,
      searchText: this.searchTextElement.value,
      defaultFields: this.defaultFields,
      defaultFixedLeftIndex: this.defaultFixedLeftIndex,
      defaultFixedRightIndex: this.defaultFixedRightIndex,
      activeTab: this.activeTab,
      open: this.reopenAfterRebuild,
      panelPosition: this.panelPosition,
    };
  }

  public restoreState(state: unknown): void {
    const searchState = state as FullSearchState | undefined;
    if (!searchState) return;

    this.draftFilters = searchState.draftFilters;
    this.appliedFilters = searchState.appliedFilters;
    this.defaultFields = searchState.defaultFields;
    this.defaultFixedLeftIndex = searchState.defaultFixedLeftIndex;
    this.defaultFixedRightIndex = searchState.defaultFixedRightIndex;
    this.searchTextElement.value = searchState.searchText;
    this.panelPosition = searchState.panelPosition;
    this.setActiveTab(searchState.activeTab);

    this.buildRowFilter();

    // 필드 구성이 바뀌었으므로 검색어·필터가 없어도 다시 검색해 이전 검색 결과를 갱신한다.
    this.runSearch(SearchDirectionMap.NEXT);

    if (searchState.open) {
      this.openSearch();
    } else {
      this.renderFilterList();
    }
  }

  private message(key: string): string {
    return String(this.gridMain.i18n().getMessage(key) ?? DEFAULT_MESSAGES[key] ?? key);
  }

  /**
   * full search template
   *
   * @private
   */
  private createTemplate() {
    const gridMain = this.gridMain;
    const searchParameter = this.cfg.searchParameter;
    const msg = (key: string) => replaceXss(this.message(key));
    const on = (flag: boolean) => (flag ? ' on' : '');

    // 그리드 영역에 갇히지 않게 숨김 컨테이너에 만든다. dg-outer-layer 와 gridLayerId 로 이 그리드의 레이어임을 알린다.
    const searchElement = createHTMLElement('div', 'dg-search-full dg-outer-layer dg-dialog-layer');
    searchElement.dataset.gridLayerId = gridMain.uid();

    searchElement.innerHTML = html`<div class="dg-search-full-header">
        <span class="dg-search-full-title">${msg('search.full.title')}</span>
        <div class="dg-search-container">
          <input type="text" class="dg-search-text" placeholder="Search" />
          <div class="dg-search-icons">
            <button class="dg-icon-button${on(searchParameter.matchCase)}" type="button" data-search-type="mc" title="Match Case">Aa</button>
            <button class="dg-icon-button${on(searchParameter.matchWholeWord)}" type="button" data-search-type="mww" title="Match Whole Word">
              <span class="dg-whole-word-icon">ab</span>
            </button>
            <button class="dg-icon-button${on(searchParameter.useRegex)}" type="button" data-search-type="regex" title="Use Regex">.*</button>
          </div>
        </div>
        <span class="dg-search-btn">
          <span class="dg-btn dg-search-prev" title="${msg('prev')}"></span>
          <span class="dg-btn dg-search-next" title="${msg('next')}"></span>
        </span>
        <span class="dg-search-full-count"></span>
        <button class="dg-search-full-close" type="button" title="${msg('search.full.close')}">&times;</button>
      </div>
      <div class="dg-search-full-tabs">
        <button class="dg-search-full-tab dg-on" type="button" data-tab="filter">${msg('search.full.tab.filter')}</button>
        <button class="dg-search-full-tab" type="button" data-tab="column">${msg('search.full.tab.column')}</button>
      </div>
      <div class="dg-search-full-body">
        <div class="dg-search-full-pane dg-on" data-pane="filter">
          <ul class="dg-search-full-filter-list"></ul>
          <button class="dg-search-full-add" type="button" title="${msg('search.full.add')}">+</button>
        </div>
        <div class="dg-search-full-pane" data-pane="column">
          <div class="dg-search-full-column-grid"></div>
        </div>
      </div>
      <div class="dg-search-full-footer">
        <button class="dg-search-full-button" type="button" data-mode="reset">${msg('search.full.reset')}</button>
        <span class="dg-search-full-message"></span>
        <button class="dg-search-full-button" type="button" data-mode="apply">${msg('search.full.apply')}</button>
        <button class="dg-search-full-button" type="button" data-mode="applyClose">${msg('search.full.applyClose')}</button>
        <button class="dg-search-full-button" type="button" data-mode="cancel">${msg('search.full.cancel')}</button>
      </div>`;

    (document.querySelector(HIDDEN_ELEMENT_SELECTOR) ?? document.body).appendChild(searchElement);

    this.searchElement = searchElement;
    this.searchTextElement = searchElement.querySelector('.dg-search-text') as HTMLInputElement;
    this.matchCountElement = searchElement.querySelector('.dg-search-full-count') as HTMLSpanElement;
    this.filterListElement = searchElement.querySelector('.dg-search-full-filter-list') as HTMLElement;
    this.headerElement = searchElement.querySelector('.dg-search-full-header') as HTMLElement;
    this.columnGridElement = searchElement.querySelector('.dg-search-full-column-grid') as HTMLElement;
    this.messageElement = searchElement.querySelector('.dg-search-full-message') as HTMLElement;

    this.initColumnRows();
    this.renderFilterList();

    this.initEvent();
  }

  /**
   * init full search event
   */
  private initEvent() {
    const cfg = this.cfg;
    const eventManager = cfg.eventManager;
    const searchParameter = cfg.searchParameter;
    const searchElement = this.searchElement;
    const onClick = (selector: string, listener: (el: HTMLElement) => void) => {
      eventManager.on({ el: searchElement, type: 'click', selector }, (_e: Event, el: HTMLElement) => listener(el));
    };

    // 패널 안의 키 입력이 그리드 단축키로 처리되지 않게 한다.
    eventManager.on({ el: searchElement, type: 'keydown' }, (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.isComposing) return;

      const target = e.target as HTMLElement;
      // 컬럼 설정 그리드의 키 입력(편집 확정·취소 등)은 그리드가 처리한다.
      if (this.columnGridElement.contains(target)) return;

      if (isEnter(e)) {
        if (target === this.searchTextElement) {
          e.preventDefault();
          this.runSearch(SearchDirectionMap.NEXT);
        } else if (hasClass(target, 'dg-search-full-value')) {
          e.preventDefault();
          this.apply(false);
        }
      } else if (isEsc(e)) {
        this.gridMain.hideLayer(searchElement);
      }
    });

    onClick('.dg-search-prev', () => this.runSearch(SearchDirectionMap.PREV));
    onClick('.dg-search-next', () => this.runSearch(SearchDirectionMap.NEXT));

    onClick('.dg-icon-button', (el) => {
      const dataSearchType = el.dataset.searchType;
      const activeFlag = !hasClass(el, 'on');

      if (dataSearchType === 'mc') {
        searchParameter.matchCase = activeFlag;
      } else if (dataSearchType === 'mww') {
        searchParameter.matchWholeWord = activeFlag;
      } else if (dataSearchType === 'regex') {
        searchParameter.useRegex = activeFlag;
      }

      toggleClass(el, 'on');
    });

    onClick('.dg-search-full-close', () => this.gridMain.hideLayer(searchElement));

    onClick('.dg-search-full-tab', (el) => this.setActiveTab(el.dataset.tab === 'column' ? 'column' : 'filter'));

    // 필터 조건 추가
    onClick('.dg-search-full-add', () => {
      this.draftFilters.push(this.createCondition());
      this.renderFilterList();
      (this.filterListElement.lastElementChild?.querySelector('.dg-search-full-value') as HTMLElement | null)?.focus();
    });

    // 필터 조건 삭제
    onClick('.dg-search-full-remove', (el) => {
      const rowIndex = this.getRowIndex(el);
      if (rowIndex < 0) return;

      this.draftFilters.splice(rowIndex, 1);
      this.renderFilterList();
    });

    // 필터 조건 값 변경
    eventManager.on({ el: this.filterListElement, type: 'input change' }, (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement;
      const condition = this.draftFilters[this.getRowIndex(target)];
      if (!condition) return;

      if (hasClass(target, 'dg-search-full-logic')) {
        condition.logic = target.value === 'or' ? 'or' : 'and';
      } else if (hasClass(target, 'dg-search-full-field')) {
        condition.field = this.filterFields[Number(target.value)]?.name ?? '';
        // 필드 타입이 바뀌면 연산자 목록도 바뀐다.
        const opElement = target.closest('li')?.querySelector('.dg-search-full-op') as HTMLSelectElement | null;
        if (opElement) this.fillOperatorOptions(opElement, condition);
      } else if (hasClass(target, 'dg-search-full-op')) {
        condition.op = target.value;
      } else if (hasClass(target, 'dg-search-full-value')) {
        condition.text = target.value;
      }
    });

    // 헤더를 끌어 패널을 옮긴다. 입력란과 버튼 위에서는 옮기지 않는다.
    eventManager.on({ el: this.headerElement, type: 'pointerdown' }, (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (e.button !== 0 || target.closest('input, button, .dg-search-container, .dg-search-btn')) return;

      e.preventDefault();
      this.startPanelDrag(e);
    });

    onClick('.dg-search-full-button', (el) => {
      const mode = el.dataset.mode;

      if (mode === 'apply') {
        this.apply(false);
      } else if (mode === 'applyClose') {
        this.apply(true);
      } else if (mode === 'reset') {
        this.reset();
      } else {
        // cancel : 적용하지 않은 변경을 버린다.
        this.draftFilters = this.cloneFilters(this.appliedFilters);
        this.gridMain.hideLayer(searchElement);
        this.initColumnRows();
        this.renderFilterList();
        this.syncColumnGrid(true);
      }
    });
  }

  private setActiveTab(tab: PanelTab) {
    this.activeTab = tab;
    this.searchElement.querySelectorAll('.dg-search-full-tab').forEach((el) => {
      el.classList.toggle('dg-on', (el as HTMLElement).dataset.tab === tab);
    });
    this.searchElement.querySelectorAll('.dg-search-full-pane').forEach((el) => {
      el.classList.toggle('dg-on', (el as HTMLElement).dataset.pane === tab);
    });

    this.syncColumnGrid(false);
  }

  /**
   * 패널이 화면 밖으로 나가지 않게 위치를 보정한다.
   *
   * @param whole true 면 패널 전체가, false 면 잡고 옮길 헤더가 화면 안에 남게 한다.
   */
  private clampPanelPosition(position: { top: number; left: number }, whole = false) {
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;
    const keepHeight = whole ? this.searchElement.offsetHeight : this.headerElement.offsetHeight;

    let { top, left } = position;
    // 크기를 알 수 없는 환경에서는 위쪽·왼쪽 경계만 지킨다.
    if (viewWidth > 0) left = Math.min(left, Math.max(0, viewWidth - this.searchElement.offsetWidth));
    if (viewHeight > 0) top = Math.min(top, Math.max(0, viewHeight - keepHeight));

    return { top: Math.max(0, top), left: Math.max(0, left) };
  }

  private startPanelDrag(startEvent: PointerEvent) {
    this.cancelPanelDrag?.();

    const searchStyle = this.searchElement.style;
    const startTop = parseFloat(searchStyle.top) || 0;
    const startLeft = parseFloat(searchStyle.left) || 0;

    const move = (e: PointerEvent) => {
      const position = this.clampPanelPosition({
        top: startTop + e.clientY - startEvent.clientY,
        left: startLeft + e.clientX - startEvent.clientX,
      });

      this.panelPosition = position;
      searchStyle.top = `${position.top}px`;
      searchStyle.left = `${position.left}px`;
    };
    const end = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', end);
      document.removeEventListener('pointercancel', end);
      this.searchElement.classList.remove('dg-moving');
      this.cancelPanelDrag = undefined;
    };

    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', end);
    document.addEventListener('pointercancel', end);
    this.searchElement.classList.add('dg-moving');
    this.cancelPanelDrag = end;
  }

  public destroy(): void {
    this.cancelPanelDrag?.();
    this.columnGrid?.destroy();
    this.columnGrid = undefined;
    // 숨김 컨테이너에 붙여 둔 패널을 제거한다.
    this.searchElement.remove();
  }

  private showMessage(text: string) {
    this.messageElement.textContent = text;
  }

  /** 목록 안의 요소가 속한 줄의 위치 */
  private getRowIndex(element: Element): number {
    const rowElement = element.closest('li');
    const listElement = rowElement?.parentElement;
    return rowElement && listElement ? Array.prototype.indexOf.call(listElement.children, rowElement) : -1;
  }

  private createCondition(): FilterCondition {
    const fieldName = this.filterFields[0]?.name ?? '';
    return { logic: 'and', field: fieldName, op: this.operators[this.getFieldType(fieldName)][0]?.key ?? '', text: '' };
  }

  private cloneFilters(filters: FilterCondition[]): FilterCondition[] {
    return filters.map((condition) => ({ ...condition }));
  }

  /**
   * 필드의 필터 값 타입. number 계열 렌더러이거나 첫 행의 값이 숫자이면 number 로 본다.
   */
  private getFieldType(fieldName: string): FilterValueType {
    const field = this.filterFields.find((item) => item.name === fieldName);

    if (
      field
      && (NUMBER_RENDERER_TYPES.includes(field.renderer?.type as string)
        || NUMBER_RENDERER_TYPES.includes(field.editRenderer?.type as string))
    ) {
      return 'number';
    }

    const dataManager = this.cfg.dataManager;
    const firstViewItem = dataManager.getOriginalViewItems()[0];
    if (firstViewItem) {
      const item = dataManager.getRowItem(firstViewItem.id);
      if (typeof item?.[fieldName] === 'number') return 'number';
    }

    return 'string';
  }

  /** 조건의 필드 타입에 맞는 연산자 목록을 채운다. 조건의 연산자가 목록에 없으면 첫 연산자로 바꾼다. */
  private fillOperatorOptions(opElement: HTMLSelectElement, condition: FilterCondition) {
    const operators = this.operators[this.getFieldType(condition.field)];

    opElement.replaceChildren(
      ...operators.map((operator) => {
        const optionElement = createHTMLElement('option', '', { value: operator.key }) as HTMLOptionElement;
        optionElement.textContent = operator.label ?? this.message(`search.op.${operator.key}`);
        return optionElement;
      }),
    );

    if (!operators.some((operator) => operator.key === condition.op)) {
      condition.op = operators[0]?.key ?? '';
    }
    opElement.value = condition.op;
  }

  /**
   * 필터 조건 목록을 그린다.
   */
  private renderFilterList() {
    const fragment = document.createDocumentFragment();

    // 바로 입력할 수 있게 빈 조건 한 줄을 둔다.
    if (this.draftFilters.length < 1 && this.filterFields.length > 0) {
      this.draftFilters.push(this.createCondition());
    }

    this.draftFilters.forEach((condition, index) => {
      const rowElement = createHTMLElement('li', 'dg-search-full-filter-row');

      const logicElement = createHTMLElement('select', 'dg-search-full-logic') as HTMLSelectElement;
      for (const logic of ['and', 'or']) {
        const optionElement = createHTMLElement('option', '', { value: logic }) as HTMLOptionElement;
        optionElement.textContent = logic.toUpperCase();
        logicElement.appendChild(optionElement);
      }
      logicElement.value = condition.logic;
      // 첫 번째 조건은 앞 조건이 없으므로 결합 방식을 숨긴다.
      if (index === 0) logicElement.style.visibility = 'hidden';

      const fieldElement = createHTMLElement('select', 'dg-search-full-field') as HTMLSelectElement;
      this.filterFields.forEach((field, fieldIndex) => {
        const optionElement = createHTMLElement('option', '', { value: fieldIndex }) as HTMLOptionElement;
        optionElement.textContent = fieldLabel(field);
        fieldElement.appendChild(optionElement);
      });
      fieldElement.value = String(Math.max(this.filterFields.findIndex((field) => field.name === condition.field), 0));

      const opElement = createHTMLElement('select', 'dg-search-full-op') as HTMLSelectElement;
      this.fillOperatorOptions(opElement, condition);

      const valueElement = createHTMLElement('input', 'dg-search-full-value', {
        type: 'text',
        autocomplete: 'off',
      }) as HTMLInputElement;
      valueElement.value = condition.text;

      const removeElement = createHTMLElement('button', 'dg-search-full-remove', {
        type: 'button',
        title: this.message('search.full.remove'),
      });
      removeElement.textContent = '-';

      rowElement.append(logicElement, fieldElement, opElement, valueElement, removeElement);
      fragment.appendChild(rowElement);
    });

    this.filterListElement.replaceChildren(fragment);
  }

  /**
   * 현재 그리드의 필드 구성으로 컬럼 설정 행을 만든다.
   */
  private initColumnRows() {
    const opts = this.gridMain.options();
    const allFieldMap = this.cfg.allFieldMap;

    // 고정 위치는 표시 컬럼 기준이다. 오른쪽 고정은 가운데 영역에 컬럼이 남을 때만 동작한다.
    const totalCount = opts.fields.reduce((sum, field) => sum + leafCount(field), 0);
    const leftCount = Math.max(opts.fixedLeftIndex, 0);
    const rightIndex = Math.max(opts.fixedRightIndex, 0);
    const rightStart = rightIndex > leftCount && rightIndex < totalCount ? rightIndex : totalCount;
    let position = 0;

    this.columnFields.clear();
    this.columnRows = opts.fields.map((field, index) => {
      const key = `c${index}`;
      const isLeaf = !(field.children && field.children.length > 0);
      const visible = !field.hidden;
      // 화면에 보이는 컬럼은 현재 너비를, 숨긴 컬럼은 옵션 너비를 보여준다.
      const currentWidth = visible && isLeaf ? allFieldMap.get(field.name)?.$width : undefined;
      const width = isLeaf ? Math.round(Number(currentWidth ?? field.width ?? 0)) || '' : '';

      const count = leafCount(field);
      const fixedLeft = count > 0 && position < leftCount;
      const fixedRight = count > 0 && position >= rightStart;
      position += count;

      this.columnFields.set(key, { field, isLeaf, initialWidth: width });

      return { key, label: fieldLabel(field), visible, width, fixedLeft, fixedRight };
    });
  }

  /** 컬럼 설정의 현재 행 목록(화면 순서) */
  private getColumnRows(): ColumnRow[] {
    return this.columnGrid ? (this.columnGrid.getItems() as ColumnRow[]) : this.columnRows;
  }

  /**
   * 컬럼 설정 그리드를 만들거나 행을 갱신한다. 크기를 잴 수 있게 패널과 컬럼 설정 탭이 보일 때만 만든다.
   *
   * @param reload 이미 만든 그리드의 행을 columnRows 로 다시 채울지 여부
   */
  private syncColumnGrid(reload: boolean) {
    if (this.columnGrid) {
      if (reload) this.columnGrid.setItems(this.columnRows.map((row) => ({ ...row })));
      return;
    }

    if (this.activeTab !== 'column' || this.searchElement.style.display !== 'block') return;

    const containerElement = this.columnGridElement;
    const checkboxField = (name: string, label: string, width: number, option: Record<string, unknown> = {}, change?: (info: any) => void) => ({
      name,
      label,
      width,
      align: 'center',
      sort: false,
      renderer: 'checkbox',
      editRenderer: { type: 'checkbox', trueValue: true, falseValue: false, change },
      ...option,
    });
    // 왼쪽·오른쪽 고정은 라디오 모양으로 보여주고 한 행에서 하나만 선택한다. 선택한 것을 다시 누르면 해제한다.
    const fixedField = (side: FixedSide, width: number) =>
      checkboxField(side, this.message(`search.full.${side}`), width, { cellClassName: 'dg-search-full-radio' }, (info) => {
        const key = info.item.key as string;
        const checked = info.value === true;
        void Promise.resolve().then(() => this.normalizeFixed(key, side, checked));
      });

    this.columnGrid = this.gridMain.createChildGrid(containerElement, {
      width: containerElement.clientWidth || 556,
      height: containerElement.clientHeight || 216,
      theme: this.gridMain.options().theme,
      editable: true,
      rowIdField: 'key',
      selectionMode: 'cell',
      aside: { lineNumber: { enabled: false } },
      body: {
        // 행을 끌어 컬럼 순서를 바꾼다.
        rowMove: {
          enabled: true,
          dragEnd: () => {
            setTimeout(() => this.normalizeFixedAfterMove(), 0);
          },
        },
      },
      fields: [
        checkboxField('visible', this.message('search.full.visible'), 60),
        { name: 'label', label: this.message('search.full.column'), width: 190, editable: false, sort: false },
        {
          name: 'width',
          label: this.message('search.full.width'),
          width: 90,
          align: 'right',
          sort: false,
          editRenderer: { type: 'number' },
        },
        // 고정 영역은 왼쪽(위쪽 행)·오른쪽(아래쪽 행)부터 이어져야 하므로 값을 바꾸면 다른 행을 함께 맞춘다.
        fixedField('fixedLeft', 80),
        fixedField('fixedRight', 84),
      ],
      items: this.columnRows.map((row) => ({ ...row })),
    } as any);
  }

  /**
   * 고정 값을 바꾼 행을 기준으로 다른 행의 고정 값을 맞춘다.
   * 왼쪽 고정은 선택하면 그 행까지(위쪽) 모두 고정하고, 해제하면 그 행부터 모두 해제한다.
   * 오른쪽 고정은 선택하면 그 행부터(아래쪽) 모두 고정하고, 해제하면 그 행까지 모두 해제한다.
   * 한 행은 왼쪽·오른쪽 가운데 하나만 선택할 수 있어, 선택한 쪽과 겹치는 반대쪽 고정은 해제한다.
   */
  private normalizeFixed(key: string, side: FixedSide, checked: boolean) {
    const columnGrid = this.columnGrid;
    if (!columnGrid) return;

    const rows = columnGrid.getItems() as ColumnRow[];
    const changedIndex = rows.findIndex((row) => row.key === key);
    if (changedIndex < 0) return;

    this.updateFixedRows(rows, (row, index) => {
      let fixedLeft = row.fixedLeft === true;
      let fixedRight = row.fixedRight === true;

      if (side === 'fixedLeft') {
        fixedLeft = checked ? index <= changedIndex || fixedLeft : index < changedIndex && fixedLeft;
        if (checked) fixedRight = index > changedIndex && fixedRight;
      } else {
        fixedRight = checked ? index >= changedIndex || fixedRight : index > changedIndex && fixedRight;
        if (checked) fixedLeft = index < changedIndex && fixedLeft;
      }

      return { fixedLeft, fixedRight };
    });
  }

  /** 행을 옮긴 뒤에도 왼쪽 고정 행은 위쪽부터, 오른쪽 고정 행은 아래쪽부터 이어지게 맞춘다. */
  private normalizeFixedAfterMove() {
    const columnGrid = this.columnGrid;
    if (!columnGrid) return;

    const rows = columnGrid.getItems() as ColumnRow[];
    const leftCount = rows.filter((row) => row.fixedLeft === true).length;
    const rightStart = rows.length - rows.filter((row) => row.fixedRight === true).length;

    this.updateFixedRows(rows, (_row, index) => ({ fixedLeft: index < leftCount, fixedRight: index >= rightStart }));
  }

  private updateFixedRows(rows: ColumnRow[], getFixed: (row: ColumnRow, index: number) => Pick<ColumnRow, FixedSide>) {
    const changes: ({ key: string } & Pick<ColumnRow, FixedSide>)[] = [];

    rows.forEach((row, index) => {
      const fixed = getFixed(row, index);
      if ((row.fixedLeft === true) !== fixed.fixedLeft || (row.fixedRight === true) !== fixed.fixedRight) {
        changes.push({ key: row.key, ...fixed });
      }
    });

    if (changes.length > 0) this.columnGrid?.updateItems(changes);
  }

  /**
   * 컬럼 설정으로 새 필드 구성을 만든다.
   */
  private buildLayout(): {
    fields: FieldItem[];
    fixedLeftIndex: number;
    fixedRightIndex: number;
    widths: Record<string, number>;
    visibleCount: number;
  } {
    const minWidth = this.gridMain.options().header.resize.minWidth;
    const widths: Record<string, number> = {};
    const fields: FieldItem[] = [];
    let fixedLeftIndex = 0;
    let rightCount = 0;
    let totalCount = 0;
    let visibleCount = 0;

    for (const row of this.getColumnRows()) {
      const info = this.columnFields.get(row.key);
      if (!info) continue;

      const visible = row.visible === true;
      const field = { ...info.field, hidden: !visible } as FieldItem;

      // 너비는 값을 바꾼 컬럼만 반영한다.
      const width = Number(row.width);
      if (info.isLeaf && row.width !== '' && width !== Number(info.initialWidth) && Number.isFinite(width) && width > 0) {
        field.width = Math.max(Math.round(width), minWidth);
        widths[field.name] = field.width;
      }

      if (visible) visibleCount++;

      const count = leafCount(field);
      totalCount += count;
      if (row.fixedLeft === true) fixedLeftIndex += count;
      else if (row.fixedRight === true) rightCount += count;

      fields.push(field);
    }

    // 오른쪽 고정은 시작 컬럼 위치로 지정한다. 가운데 영역에 컬럼이 하나는 남아야 하므로 모자라면 오른쪽 고정을 줄인다.
    let fixedRightIndex = rightCount > 0 ? Math.max(totalCount - rightCount, fixedLeftIndex + 1) : 0;
    if (fixedRightIndex >= totalCount) fixedRightIndex = 0;

    return { fields, fixedLeftIndex, fixedRightIndex, widths, visibleCount };
  }

  /**
   * 적용된 조건으로 행 필터를 다시 만든다.
   */
  private buildRowFilter() {
    const matchCase = this.cfg.searchParameter.matchCase;
    const baseFilter = createRowFilter(
      this.appliedFilters,
      (fieldName) => this.getFieldType(fieldName),
      this.operators,
      matchCase,
    );

    this.rowFilterMatchCase = matchCase;

    if (!baseFilter) {
      this.rowFilter = undefined;
      return;
    }

    // 강조 표시와 일치 항목 이동은 화면에 보이는 컬럼만 대상으로 한다. 조건 필드가 모두 숨겨져 있으면 그대로 둔다.
    const visibleFields = new Set(this.allFieldNames);
    this.rowFilter = (item: any) => {
      const fields = baseFilter(item);
      if (!fields) return null;

      const visible = fields.filter((fieldName) => visibleFields.has(fieldName));
      return visible.length > 0 ? visible : fields;
    };
  }

  /**
   * 편집 중인 필터 조건과 컬럼 설정을 적용한다.
   */
  private apply(close: boolean) {
    const layout = this.buildLayout();

    if (layout.visibleCount < 1) {
      this.setActiveTab('column');
      this.showMessage(this.message('search.full.selectColumn'));
      return;
    }
    this.showMessage('');

    this.appliedFilters = this.cloneFilters(this.draftFilters);

    const opts = this.gridMain.options();

    if (
      layoutKey(layout.fields, layout.fixedLeftIndex, layout.fixedRightIndex)
      !== layoutKey(opts.fields, opts.fixedLeftIndex, opts.fixedRightIndex)
    ) {
      // 화면 구조를 다시 만들면 이 객체는 버려지고, 새 검색 객체가 상태를 이어받아 검색한다.
      this.reopenAfterRebuild = !close;
      this.gridMain.rebuildFields(layout.fields, layout.fixedLeftIndex, {
        widths: layout.widths,
        fixedRightIndex: layout.fixedRightIndex,
      });
      return;
    }

    this.buildRowFilter();
    this.runSearch(SearchDirectionMap.NEXT);

    if (close) this.gridMain.hideLayer(this.searchElement);
  }

  /**
   * 검색어와 필터 조건을 지우고 컬럼 설정을 처음 상태로 되돌린다.
   */
  private reset() {
    this.draftFilters = [];
    this.appliedFilters = [];
    this.rowFilter = undefined;
    this.searchTextElement.value = '';
    this.showMessage('');

    const opts = this.gridMain.options();

    if (
      layoutKey(this.defaultFields, this.defaultFixedLeftIndex, this.defaultFixedRightIndex)
      !== layoutKey(opts.fields, opts.fixedLeftIndex, opts.fixedRightIndex)
    ) {
      this.reopenAfterRebuild = true;
      this.gridMain.rebuildFields(deepCopy(this.defaultFields) as FieldItem[], this.defaultFixedLeftIndex, {
        keepWidths: false,
        fixedRightIndex: this.defaultFixedRightIndex,
      });
      return;
    }

    this.initColumnRows();
    this.renderFilterList();
    this.syncColumnGrid(true);

    this.runSearch(SearchDirectionMap.NEXT);
  }

  public search(searchText: string, opts: SearchMode): any {
    const cfg = this.gridMain.config();

    const options: SearchMode = merge({}, this.defaultSearchOpts, opts);

    if (options.searchFields === ALL_SELECT_VALUE) {
      options.searchFields = this.allFieldNames;
    }

    // 패널에서 적용한 필터 조건을 함께 건다. 필터가 있으면 조건을 만족하는 행만 표시한다.
    if (!options.rowFilter && this.rowFilter) {
      options.rowFilter = this.rowFilter;
    }
    if (options.rowFilter) {
      options.hideNonMatched = true;
    }

    this.searchTextElement.value = searchText;
    if (searchText === '' && !options.rowFilter) {
      cfg.searchEnabled = false;
      this.setMatchCountText(true);
      this.gridMain.getBody().clearSearchHighlight();
    } else {
      cfg.searchEnabled = true;
    }

    cfg.dataManager.search(searchText, options);

    // 검색을 해제한 경우에는 일치 건수를 표시하지 않는다.
    if (!cfg.searchEnabled) this.setMatchCountText(true);

    this.gridMain.refreshBody(true, 'search');
    this.gridMain.getHeader().setSearchIcon(cfg.searchEnabled);

    const searchMatchInfo = this.cfg.searchMatchInfo;

    return { count: searchMatchInfo.matchCount, matchIndex: searchMatchInfo.currentMatchIndex };
  }

  private runSearch(direction: SearchDirection) {
    const searchText = this.searchTextElement.value;
    const searchParameter = this.cfg.searchParameter;

    searchParameter.searchText = searchText;
    searchParameter.searchFields = ALL_SELECT_VALUE;

    // 대소문자 구분이 바뀌면 필터 조건도 같은 기준으로 다시 만든다.
    if (this.rowFilter && this.rowFilterMatchCase !== searchParameter.matchCase) {
      this.buildRowFilter();
    }

    this.search(searchText, {
      matchCase: searchParameter.matchCase,
      matchWholeWord: searchParameter.matchWholeWord,
      useRegex: searchParameter.useRegex,
      searchFields: ALL_SELECT_VALUE,
      direction,
    } as SearchMode);
  }

  setMatchCountText(clear = false) {
    if (clear) {
      this.matchCountElement.textContent = '';
      return;
    }
    const searchMatchInfo = this.cfg.searchMatchInfo;

    if (searchMatchInfo.matchCount > 0) {
      this.matchCountElement.textContent = `${searchMatchInfo.currentMatchIndex}/${searchMatchInfo.matchCount}`;
    } else {
      this.matchCountElement.textContent = '0/0';
    }
  }
}
