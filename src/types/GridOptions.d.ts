import type { OptionCallback, RowId, ViewItem } from './Common';
import type { ContextMenuOptions } from './ContenxtMenu';
import type { DataSourceOptions } from './DataSource';
import type { FieldItem } from './GridField';
import type { FieldSortInfo } from './Header';
import type { SummaryItem, SummaryOptions } from './Summary';
import type { ToolbarLayout } from './Toolbar';
import type { DeleteMode, HorizontalRegion, HoverMode, SelectionMode } from '@/constants';
import type { BodyStyle, ThemeType } from '@/constantStyles';

/**
 * grid options
 *
 * @interface GridOptions
 * @typedef {GridOptions}
 */
export interface GridOptions {
  /**
   * 그리드명
   */
  title?: string;
  /**
   * PDF 기본 글꼴 파일 URL. 상대 경로는 페이지 URL을 기준으로 해석한다.
   * 지정하지 않으면 번들에 포함된 NotoSansKR 글꼴을 사용한다.
   */
  pdfFontUrl?: string;
  /**
   * 고유 아이디 키값
   */
  rowIdField?: string;
  /**
   *  테마 값
   *
   *  지정하지 않으면 상위 요소의 `data-daracl-theme` 속성(light | dark)을 따르고,
   *  속성도 없으면 기본 테마(light)로 표시한다. 지정하면 해당 그리드만 그 테마로 고정된다.
   */
  theme?: ThemeType;
  /**
   * 높이 O
   */
  height: 'auto' | number;
  /**
   *  넓이값
   */
  width: 'auto' | number;

  /**
   * window resize delay
   */
  windowResizeDelay: number;

  /**
   *  왼쪽 고정 컬럼
   */
  fixedLeftIndex: number;

  /**
   *  오른쪽 고정 컬럼
   */
  fixedRightIndex: number;

  /**
   * grid body style
   */
  style: BodyStyle;

  /**
   * 넓이 고정 여부.
   */
  enabledWidthFixed: boolean;
  /**
   * 기본 포멧터 사용여부
   */
  useDefaultFormatter: boolean;
  /**
   * cell 선택 모드 row, cell, multiRow, multiCell, none
   */
  selectionMode: SelectionMode;

  /**
   * hover 모드 row, cell, none
   */
  hoverMode?: HoverMode;

  /**
   * 삭제 모드 soft, hard
   *
   * dataSource.save를 사용하면 삭제 행을 추적해야 하므로 지정하지 않을 때 soft로 동작하며 hard는 허용하지 않는다.
   */
  deleteMode?: DeleteMode;

  /**
   * soft 삭제에서 저장한 적 없는 추가 행(상태 C)도 삭제 표시로 남길지 여부.
   *
   * false 이면 removeItems 가 추가 행을 표에서 바로 제거한다(한 번의 Undo 로 되돌릴 수 있다).
   * 트리에서 자손에 저장된 행이 있는 추가 행은 삭제 표시로 남긴다. deleteMode 가 hard 이면 쓰이지 않는다.
   * @default true
   */
  softDeleteNewRows?: boolean;

  /**
   * 서버 연동(AJAX) 설정. 지정하지 않으면 기존과 동일하게 로컬 데이터만 사용한다.
   */
  dataSource?: DataSourceOptions;
  /**
   * 툴팁 활성화 여부
   */
  enabledTooltip: boolean;
  /**
   * add시 item max로 유지할 카운트
   */
  addLimitRow: number;
  /**
   * value filter function (colItem, objectValue)
   */
  valueFilter: boolean | OptionCallback;

  dataTypeFormatter: {
    money: ValueFormatter;
    number: ValueFormatter;
  };

  /**
   * 수정 모드 활성화
   */
  editable: boolean;
  /**
   * header options
   */
  header: HeaderOptions;
  /**
   * find option
   */
  search: SearchOptions;
  /**
   * toolbar option
   */
  toolbar: ToolbarOptions;
  /**
   * aside option
   */
  aside: AsideOptions;

  /**
   * body option
   */
  body: BodyOptions;

  /**
   * scroll option
   */
  scroll: ScrollOptions;
  /**
   * paging option
   */
  paging?: PagingParam;
  /**
   * footer option
   */
  footer: FooterOptions;

  /**
   * i18n
   */
  i18n: any;
  /**
   * setting condition operator
   */
  operators: any;

  /**
   * column info
   */
  fields: FieldItem[];
  /**
   * row info
   */
  items: any[];

  /**
   * 요약정보
   */
  summary?: SummaryOptions;

  /**
   * context menu option
   *
   * @type {ContextMenuOptions}
   */
  contextMenu?: ContextMenuOptions;

  tree?: TreeOptions;

  /**
   * Fields used to build nested body groups, from outermost to innermost.
   */
  groupingFields?: string[];

  /**
   * Fields whose consecutive equal values are displayed as vertically merged cells.
   * Field order defines the nested merge levels, from outermost to innermost.
   */
  rowSpanFields?: string[];

  /** 그룹 소계·총계의 필드와 집계 방식. sum, avg, count, min, max 또는 행 배열을 받는 함수. */
  groupSummaryFields?: SummaryItem[];

  /**
   * 그룹별 집계 행 표시 여부. 기본값 true.
   * groupingFields의 모든 단계마다 그룹 뒤에 소계 행을 추가한다(안쪽 단계 소계 → 바깥 단계 소계 순).
   */
  showGroupSummary?: boolean;

  /** 전체 집계 행 표시 여부. 기본값 true. */
  showGrandSummary?: boolean;

}

export interface TreeOptions {
  /**
   * 각 row를 고유하게 식별하는 필드명
   * 예: 'id'
   * 모든 row는 반드시 unique 해야 함
   */
  idField?: string;

  /**
   * 부모 row의 id를 참조하는 필드명
   * 예: 'parentId'
   * - 루트 노드는 null, undefined, '0' 등으로 처리 가능
   */
  parentIdField?: string;

  /**
   * 자식 노드 배열이 저장되는 필드명
   * 기본값: 'children'
   * 예: 'nodes', 'items', 'childList'
   */
  childrenField?: string;

  /**
   * 초기 렌더 시 자동으로 펼칠 depth
   * 예: 0 = 루트만, 1 = 1단계까지 펼침
   * defaultExpandedIds보다 우선순위 낮게 처리하는 것을 권장
   */
  expandDepth?: number;

  /**
   * 특정 row들을 초기 상태에서 펼칠 때 사용
   * 예: ['A', 'B']
   * - 서버에서 expand 상태를 내려줄 때 유용
   * - expandDepth보다 우선 적용 권장
   */
  defaultExpandedIds?: RowId[];

  /**
   * flat 데이터 구조를 tree 구조로 변환할지 여부
   * true: [{id, parentId}] → tree 변환
   * false: 이미 children 구조를 가진 데이터로 간주
   * 대용량 데이터에서는 변환 비용 고려 필요
   */
  isFlatData?: boolean;
  /**
   * 각 tree node에 적용할 icon CSS class를 반환하는 함수
   *
   * - node 상태(leaf, expanded, type 등)에 따라 다른 icon class를 지정할 때 사용
   * - 반환값은 실제 DOM className으로 적용됨
   *
   * 예:
   *  (node) => node.isLeaf ? 'dg-file' : 'dg-folder'
   */
  treeNodeIconClass?: OptionCallback;

  /**
   * 하위 노드 존재 여부를 나타내는 필드명
   *
   * - lazyLoad와 함께 사용한다. 값이 true인 행은 children이 비어 있어도 폴더로 표시되고,
   *   펼칠 때 lazyLoad로 하위 노드를 불러온다.
   * - 기본값: 'hasChildren'
   */
  hasChildrenField?: string;

  /**
   * 하위 노드 지연 로딩 함수
   *
   * - 아직 로드하지 않은 폴더 노드를 펼칠 때 호출되며, 반환한 행들이 해당 노드의 자식으로 추가된다.
   * - 추가된 행은 조회(READ) 상태이며 Undo/Redo 이력에 기록되지 않는다.
   * - 실패(reject)하면 노드는 접힌 상태로 남고 다시 펼칠 때 재시도한다.
   * - signal은 grid destroy·setItems 시 abort 된다.
   *
   * 예: (item, signal) => fetch(`/api/nodes?pid=${item.id}`, { signal }).then((res) => res.json())
   */
  lazyLoad?: (item: any, signal: AbortSignal) => Promise<any[]>;
}

/**
 * header options
 *
 * @interface HeaderOptions
 * @typedef {HeaderOptions}
 */
export interface HeaderOptions {
  /**
   * header 보기 여부
   * @default true
   */
  view: boolean;

  /**
   * header 높이
   * @default 25
   */
  height: number | number[];

  /**
   * 정렬 여부
   *
   * @default true
   */
  sort: SortOption;

  /**
   * header resize option
   */
  resize: HeaderResize;
  /**
   * 전체 선택 활성화 여부
   */
  enabledAllColumnSelection: boolean;
  /**
   * 마우스 휠로 가로 스크롤 이동할지 여부.
   */
  enabledScroll: boolean;
  /**
   * 모든 header label 활성화 할지 여부
   */
  enabledViewAllLabel: boolean;

  /**
   * help 버튼 옵션
   */
  help: {
    /**
     * header help btn 활성 여부.
     */
    enabled: boolean;
    /**
     * help content
     */
    content: string | OptionCallback;
    /**
     * click event
     */
    click?: OptionCallback;
    /**
     * delay
     */
    showDelay: number;
  };

  /**
   * drag 여부
   */
  drag: {
    /**
     * 활성화여부
     */
    enabled?: boolean;
    /**
     * drop selector
     */
    dropSelector?: string;
    /**
     * drop callback
     */
    dropCallback?: boolean | OptionCallback;
  };
}

/**
 * 정렬 옵션
 */
export type SortOption = {
  /**
   * 정렬 활성화 여부
   */
  enabled: boolean;
  /**
   * null value 를 항상 끝으로 유지 할지 여부
   */
  nullsLast: boolean;
  /** 실제 행 배열을 정렬하여 반환한다. 기존 ViewItem[] 반환도 지원한다. */
  customSorting?: CustomSortingCallback;
};

/**
 * 검색 결과의 전체 행을 페이징 전에 정렬한다. 그룹 가상 행은 전달하지 않는다.
 * 트리는 계층을 유지하기 위해 형제 행 배열마다 호출한다.
 * 각 입력 행을 ID 변경·누락·중복 없이 한 번씩 반환해야 한다. 행은 얕은 복사본이다.
 */
export type CustomSortingCallback = (
  items: Record<string, any>[],
  sortOrders: FieldSortInfo[],
  options: SortOption,
) => Record<string, any>[] | ViewItem[];

export interface HeaderResize {
  /**
   *  resize 활성화 여부
   */
  enabled: boolean; // 활성화여부

  /**
   * 변경시 콜백 함수
   */
  update: boolean | OptionCallback;
  /**
   * 컬럼 최소 넓이
   */
  minWidth: number;
  /**
   * 컬럼 최대 넓이
   */
  maxWidth: number; // 컬럼 최대 넓이
}

/**
 * search options
 *
 * @interface SearchOptions
 * @typedef {SearchOptions}
 */
export interface SearchOptions {
  /**
   * 활성화 여부
   */
  enabled?: boolean;

  /**
   * 검색어 완전 일치 여부 (정규식)
   */
  matchWholeRegex?: RegExp;

  /**
   * 검색어가 포함되지 않은 행 숨김 여부
   * @default false
   */
  hideNonMatched?: boolean;

  /**
   * 검색 UI 모드
   * - simple : 필드 선택 + 검색어
   * - full : 전체 검색어 + 여러 컬럼의 필터 조건(연산자, AND/OR) + 컬럼 설정(표시·순서·너비·고정)
   * @default 'simple'
   */
  mode?: 'simple' | 'full';

  /**
   * 고정 컬럼 활성여부
   */
  enabledColumnFix?: boolean;

  /**
   * 직접 처리 할경우. function 으로 처리.
   */
  click?: boolean | OptionCallback;

  /**
   * button 으로만 닫기 여부
   */
  onlyCloseButton?: boolean;

  /**
   * 검색어 local storage에 저장 여부
   */
  useRememberValue?: boolean;

  /**
   * 넓이
   */
  width?: number;

  /**
   * 높이
   */
  height?: number;

  /**
   * click 콜백
   */
  callback?: boolean | OptionCallback;

  /**
   * 이전 설정값
   */
  rememberValue?: {
    /**
     *  검색 필드
     */
    field?: string;
    /**
     * 검색어
     */
    keyword?: string;
  };
}

/**
 * 툴바 서버 조회(searchRemote) 자동 실행 설정. dataSource.load가 필요하다.
 */
export interface ToolbarRemoteOptions {
  /**
   * 조회를 실행할 시점. 'search'는 검색 필드의 Enter·검색 버튼, 'change'는 조건 필드(검색어 입력 제외) 값 변경이다.
   * @default ['search']
   */
  trigger?: ('search' | 'change')[];
  /**
   * 'change' 트리거의 연속 변경 지연 시간(ms)
   * @default 'change' 포함 시 300, 그 외 0
   */
  debounce?: number;
  /**
   * 미저장 변경을 버리고 조회할지 여부. false이면 UNSAVED_CHANGES로 거부하고 loadError 이벤트로 알린다.
   * @default false
   */
  discardChanges?: boolean;
}

/**
 * toolbar options
 *
 * @interface ToolbarOptions
 * @typedef {ToolbarOptions}
 */
export interface ToolbarOptions {
  /**
   * 활성화 여부
   */
  enabled: boolean;

  /**
   * 검색 필드 등에서 툴바 값으로 searchRemote를 자동 실행한다. true이면 `{ trigger: ['search'] }`.
   * 필드의 search 콜백이 있으면 먼저 실행하며 false를 반환하면 자동 조회하지 않는다.
   */
  remote?: boolean | ToolbarRemoteOptions;

  /**
   * 툴바 스크롤 방향키 비활성화 여부
   */
  arrowEnabled?: boolean;

  /**
   * 툴바 스크롤바 활성화 여부
   */
  scrollbarEnabled?: boolean;

  /**
   * 높이
   */
  height: number;
  /**
   * item의 기본값
   *
   * key는 item의 name이며, 렌더링 시 기본값으로 사용
   */
  defaultValues?: Record<string, any>;

  /**
   * toolbar items
   */
  items: ToolbarLayout[][];
}

/**
 * aside option
 *
 * @interface AsideOptions
 * @typedef {AsideOptions}
 */
export interface AsideOptions {
  /**
   * 번호 보일지 여부
   */
  lineNumber: {
    /**
     *  활성화 여부
     */
    enabled?: boolean;
    /**
     * label
     */
    label?: string;
    /**
     * 넓이
     */
    width?: number;
    /**
     * 순서
     */
    order?: number;
  };
  /**
   * 체크 박스
   */
  rowCheckbox: {
    /**
     * 활성화 여부
     */
    enabled: boolean;
    /**
     * 넓이
     */
    width?: number;
    /**
     * 순서
     */
    order?: number;
    /**
     * click 콜백
     */
    click?: OptionCallback;

    /**
     * Row 선택 시 체크박스도 함께 체크
     *
     * @default false
     */
    checkOnRowSelect?: boolean;

    /**
     * 다중 선택 허용 여부
     *
     */
    allowMultiSelect?: boolean;
  };
  /**
   * 수정 여부
   */
  modifyInfo: {
    /**
     * 활성화 여부
     */
    enabled?: boolean;
    /**
     * 컬럼명
     */
    label?: string;
    /**
     * 순서
     */
    order?: number;
    /**
     * 넓이
     */
    width?: number;
  };
}

/**
 * body option
 *
 * @interface BodyOptions
 * @typedef {BodyOptions}
 */
export interface BodyOptions {
  /**
   * cell double click 이벤트
   */
  cellDblClick?: OptionCallback;

  /**
   * cell (click) 이벤트
   */
  cellClick?: OptionCallback;

  /**
   * disable keydown
   */
  disableKeydown?: boolean;

  /**
   * 화살표 키 이동 등 key 이벤트 핸들러
   */
  keyNavHandler?: OptionCallback;

  /**
   * 붙여넣기 전 호출 이벤트
   */
  pasteBefore?: OptionCallback;

  /**
   * 붙여넣기 후 호출 이벤트
   */
  pasteAfter?: OptionCallback;

  /**
   * 행 이동(row drag & drop / reorder / tree 이동) 옵션
   */
  rowMove?: RowMoveOptions;

  /**
   * row 단위 옵션
   */
  row: {
    /**
     * row 높이(px). 기본 26, 최소 22 (더 작은 값은 22로 적용)
     */
    height: number;

    /**
     * 추가 스타일 적용 여부
     * boolean 또는 callback으로 row 단위 제어 가능
     */
    addStyle: boolean | OptionCallback;

    /**
     * row double click 이벤트
     */
    dblClick: boolean | OptionCallback;
  };
}

export interface RowMoveEventParams {
  moveItems: any[];
  /** 기준 행의 화면 row index. 계산된 위치가 없으면 -1 */
  dropItemIdx: number;
  /** 기준 행의 앞·뒤. inside(자식으로 넣기)는 tree 에서 allowChangeParent 가 true 일 때만 전달된다. */
  position: 'before' | 'after' | 'inside';
}
/**
 * scroll option
 *
 * @interface ScrollOptions
 * @typedef {ScrollOptions}
 */
export interface ScrollOptions {
  /**
   * 이벤트 전파 여부.
   */
  enabledWheelInContainer?: boolean;
  /**
   * size
   */
  width: number;
  /**
   * 세로 스크롤 옵션
   */
  vertical: {
    enabled: boolean;
    /**
     * 스크롤 스피드 row 1
     */
    speed: number;
    /**
     * 스크롤 이벤트 콜백
     */
    onUpdate?: OptionCallback;
    /**
     * item 카운트 tooltip
     */
    enabledTooltip: boolean;
  };
  /**
   * 가로 스크롤 옵션
   */
  horizontal: {
    enabled: boolean;
    /**
     * 스크롤 스피드
     */
    speed: number;
    /**
     * 마우스 wheel 로 스크롤 이동 여부
     */
    enabledWheel: boolean;
    /**
     * 스크롤 이벤트 콜백
     */
    onUpdate: OptionCallback | boolean;
  };
}

/**
 * Navigation option
 *
 * @interface FooterOptions
 * @typedef {FooterOptions}
 */
export interface FooterOptions {
  /**
   * navigation page 사용여부
   */
  enabled?: boolean;

  /**
   * 높이
   */
  height?: number; // 높이 값

  paging?: {
    enabled?: boolean;
    /**
     * 위치 값
     */
    position?: HorizontalRegion;
    /**
     * 페이지 포켓 위치
     */
    formatPosition?: HorizontalRegion;
    /**
     * 페이지 메시지 포멧. false 이면 메시지 영역을 표시하지 않는다.
     */
    format?: string | OptionCallback | false;

    /**
     * page num callback
     */
    callback?: OptionCallback; // 페이지 콜백
  };

  selection?: {
    /**
     * 위치 값
     */
    position?: HorizontalRegion;
    format: string | OptionCallback;

    showSummary?: boolean;
  };
}

/**
 * paging param
 *
 * @interface PagingParam
 * @typedef {PagingParam}
 */
export interface PagingParam {
  /**
   * 전체 카운트
   */
  totalCount: number;
  /**
   * 현재 페이지 정보
   */
  page: number;
  /**
   * 페이지 row 카운트
   */
  pageSize: number;
  /**
   * 페이지 카운트
   */
  unitPage: number;
}

export interface ValueFormatter {
  /**
   * prefix
   */
  prefix: string;
  /**
   * suffix
   */
  suffix: string;
  /**
   * 소수점.
   */
  fixed: number;
  /**
   * custom formatter
   */
  formatter?: OptionCallback;
}

export interface RowMoveOptions {
  /**
   * 기능 활성화 여부
   */
  enabled: boolean;

  enabledDragHandle?: boolean;

  /**
   * 드래그 핸들 컬럼 지정
   * 컬럼 key 또는 배열로 지정 가능
   * 지정하지 않으면 전체 row 어디서든 drag 가능
   */
  dragHandle?: string;

  /**
   * 드래그 가능 여부를 동적으로 제어
   * false 를 반환한 행은 드래그되지 않는다(여러 행을 함께 옮길 때 하나라도 false 이면 드래그하지 않는다).
   * @param rowData 현재 row 데이터
   * @param rowIndex row index
   */
  draggable?: (rowData: any, rowIndex: number) => boolean;

  /**
   * 다른 parent(row)로 이동 허용 여부 (tree 전용, 기본값 false)
   * - false: 같은 부모 안에서 순서만 바꿀 수 있다.
   * - true: 다른 부모로 옮길 수 있고, 행 가운데에 놓으면 그 행의 자식(inside)으로 들어간다.
   * 어느 경우에도 노드는 자손과 함께 옮겨지며 자기 자손 쪽으로는 옮길 수 없다.
   */
  allowChangeParent?: boolean;

  /**
   * 드래그 시작 이벤트
   *  @param params.moveItems 이동하는 row 데이터 배열
   * @returns 이동 허용 여부 (false 반환 시 해당 드래그 동작 취소)
   * - 드래그 시작 시점에 이동을 허용할지 여부를 결정하는 콜백 함수
   * - 예: 특정 row는 이동 불가하도록 설정 가능
   * - 반환값이 false인 경우 해당 드래그 동작이 취소되고, row는 원래 위치에 남게 됨
   * - 반환값이 true이거나 undefined인 경우 드래그가 정상적으로 진행됨
   */
  dragStart?: (params: { moveItems: any[] }) => boolean | void;

  /**
   * 드래그 중 위치 변경 이벤트
   * (UI 업데이트, placeholder 이동 등)
   * @param params.moveItems 이동하는 row 데이터 배열
   * @param params.dropItemIdx 현재 드롭 위치의 row index
   * @returns 드롭 허용 여부 (false 반환 시 해당 위치로의 드롭 금지)
   * - 드래그 중에 현재 드롭 위치가 유효한지 여부를 결정하는 콜백 함수
   * - 예: 특정 위치에는 드롭 불가하도록 설정 가능
   * - 반환값이 false인 경우 해당 위치로의 드롭이 금지되고, UI 상에서 드롭 위치 표시 등이 업데이트되지 않음
   * - 반환값이 true이거나 undefined인 경우 해당 위치로의 드롭이 허용되고, UI 업데이트 등이 정상적으로 진행됨
   */
  dragOver?: (params: RowMoveEventParams) => boolean | void;

  /**
   * 드롭 완료 이벤트
   * @param params.moveItems 이동하는 row 데이터 배열
   * @param params.dropItemIdx 드롭된 위치의 row index
   * @param params.position 드랍 위치
   * @returns 드롭 허용 여부 (false 반환 시 드롭 동작 취소)
   * - 드롭이 완료된 후에 해당 드롭 동작을 최종적으로 허용할지 여부를 결정하는 콜백 함수
   * - 예: 특정 조건에서는 드롭을 취소하도록 설정 가능
   * - 반환값이 false인 경우 해당 드롭 동작이 취소되고, row는 원래 위치로 돌아감
   * - 반환값이 true이거나 undefined인 경우 드롭이 정상적으로 완료되고, row는 새로운 위치에 남게 됨
   */
  drop?: (params: RowMoveEventParams) => boolean | void;

  /**
   * 드래그 종료 이벤트
   * @param params.moveItems 이동하는 row 데이터 배열
   * @param params.dropItemIdx 드롭된 위치의 row index (drop이 취소된 경우에도 마지막 드롭 위치)
   * @param params.position 드랍 위치
   * @returns void
   * - 드래그가 종료된 후에 호출되는 콜백 함수로, 드롭 성공 여부와 관계없이 항상 호출됨
   * - dragStart 가 false 를 반환해 드래그가 시작되지 않은 경우에는 호출되지 않음
   * - dropItemIdx·position 은 drop 콜백과 같은 값(놓은 기준 행의 번호와 위치)
   * - 예: 드래그 종료 시점에 리소스 정리, 상태 초기화 등의 작업 수행 가능
   */
  dragEnd?: (params: RowMoveEventParams) => boolean | void;

  dragTemplate?: OptionCallback;
}
