import type { HistoryEntry } from './HistoryManager';
import type { MovePosition } from '../constants.js';
import type { AddRowOptions, CURRENT_MATCH_INFO, MatchedField, RowId, SearchMatchInfo, SearchMode, SearchResult, TreeLoadState, TreeViewItem, ViewItem } from '../types/Common.js';
import type { GridOptions, SortOption } from '../types/GridOptions.js';
import type { FieldSortInfo } from '../types/Header.js';
import type { GridMain } from '../view/GridMain.js';
import { DataManager } from './DataManager';
/** 노드 이동 확인용 색인 */
export interface TreeMoveIndex {
    byId: Map<RowId, TreeViewItem>;
    order: Map<RowId, number>;
}
export declare class TreeDataManager extends DataManager {
    private readonly idViewItemMap;
    private readonly idKey;
    private readonly pidKey;
    private readonly childrenKey;
    private readonly hasChildrenKey?;
    private originalTreeItems;
    private viewTreeItems;
    private flatViewTreeItems;
    private readonly visibleIndexMap;
    constructor(opts: GridOptions, gridMain: GridMain);
    /**
     * children이 없는 노드가 지연 로딩 대상인지 확인한다.
     * @param item 원본 행
     */
    private isLazyNode;
    /**
     * 지연 로딩이 필요한 노드인지 확인한다. (아직 로드하지 않았거나 이전 로드가 실패한 경우)
     * @param rowId 행 ID
     */
    needsLoad(rowId: RowId): boolean;
    getLoadState(rowId: RowId): TreeLoadState | undefined;
    setLoadState(rowId: RowId, state: TreeLoadState): void;
    /**
     * 지연 로딩한 하위 행들을 부모 노드의 자식으로 추가하고 노드를 펼친다.
     * 조회(READ) 상태로 추가하며 History에는 기록하지 않는다.
     *
     * @param parentId 부모 행 ID
     * @param items 불러온 하위 행 배열
     * @returns 부모 노드를 찾았으면 true
     */
    appendChildren(parentId: RowId, items: any[]): boolean;
    /**
     * 트리 노드 렌더링을 위한 데이터 초기화
     * @param items 원본 데이터 배열
     */
    setItems(items: any[]): void;
    private getOriginalTreeViewItems;
    protected getUnfilteredViewItems(): ViewItem[];
    protected refreshViewAfterMutation(): void;
    protected syncHistoryViewItems(entry: HistoryEntry, undo: boolean): void;
    private convertOriginalTreeToTreeViewItems;
    /**
     * flat → tree
     * @param flatItems items
     * @returns
     */
    private buildTree;
    /**
     * viewItems
     */
    buildViewItems(): void;
    /** 현재 정렬 순서를 유지하면서 접힌 하위 행까지 반환한다. */
    getAllTreeViewItems(): TreeViewItem[];
    private getTreeToList;
    /**
     * toggle row expand/collapse
     * @param rowId 행의 ID
     */
    toggleRow(rowId: RowId): void;
    /**
     * 모든 행을 접음
     */
    collapseAll(): void;
    /**
     * 모든 행을 펼침
     */
    expandAll(): void;
    private allToggle;
    /**
     * 특정 행을 펼침
     * @param rowId 펼칠 행의 ID
     * @returns
     */
    expandRow(rowId: RowId): void;
    private expandParents;
    /**
     * 검색
     *
     * @param keyword 검색어
     * @param options 검색 옵션
     * @returns
     */
    getSearchData(keyword: string, options: SearchMode): SearchResult;
    getMatchInfo(searchMatchInfo: SearchMatchInfo, isNew: boolean, options: SearchMode): CURRENT_MATCH_INFO;
    createMatchInfo(matchId: RowId, rowIndex: number, cellIndex: number, matchedFields: MatchedField[]): CURRENT_MATCH_INFO;
    /**
     * 정렬
     *
     * @param sortOrders 정렬 정보
     * @param sortOpts 정렬 옵션
     * @returns
     */
    getSortData(sortOrders: FieldSortInfo[], sortOpts: SortOption): any[];
    getRowIndexById(rowId: RowId): number;
    /**
     * 트리 구조에 신규 행 아이템들을 추가
     *
     * @param items 추가할 아이템 배열
     * @param addOpts 추가 옵션 { rowId?, position? ('before' | 'after' | 'inside') }
     */
    addItems(items: any[], addOpts?: AddRowOptions, status?: string): number;
    /**
     * 신규 아이템을 재귀적으로 TreeViewItem으로 변환하고 rowMap에 등록한다.
     *
     * @param list 원본 행 배열
     * @param currentDepth 깊이
     * @param currentPid 부모 행 ID
     * @param status 행 상태
     * @returns 변환된 트리 노드 배열
     */
    private createTreeViewNodes;
    /**
     * 행 삭제 구현
     * @param ids 삭제할 행의 ID 배열
     * @returns 삭제된 행 ID 배열
     */
    removeItems(ids: RowId[]): RowId[];
    /**
     * 이동할 노드를 정리한다.
     * 없는 행은 빼고, 조상이 함께 선택된 노드는 조상을 따라가므로 제외하며, 트리 순서로 정렬한다.
     *
     * @param ids 이동할 행 ID 배열
     * @param byId 전체 노드 조회용 Map
     * @param order 트리 순서(행 ID → 순번)
     * @returns 실제로 옮길 최상위 노드 배열
     */
    private resolveMoveNodes;
    /**
     * 노드 이동 계획을 세운다. 이동할 수 없으면 undefined 를 반환한다.
     *
     * - 자기 자신이나 자기 자손 안으로는 옮길 수 없다.
     * - allowChangeParent 가 false 이면 같은 부모 안에서만 옮길 수 있다.
     * - 아직 하위를 불러오지 않은 지연 로딩 노드 안으로는 옮길 수 없다.
     *
     * @param ids 이동할 행 ID 배열
     * @param targetId 기준 행 ID
     * @param position 기준 행의 앞(before)·뒤(after)·안(inside)
     * @param allowChangeParent 부모 변경 허용 여부
     */
    private planMoveNodes;
    /**
     * 노드 이동 확인에 쓰는 색인(행 ID → 노드, 행 ID → 트리 순번)을 만든다.
     * 전체 노드를 한 번 순회하므로 드래그를 시작할 때 한 번 만들어 canMoveNodes 에 넘긴다.
     * 트리 구조가 바뀌면 다시 만들어야 한다.
     */
    createMoveIndex(): TreeMoveIndex;
    /**
     * 지정한 행으로 끝나는 조상들을 가까운 순서로 반환한다.
     * 행이 부모의 마지막 자식이면 화면에서 "그 행의 뒤"와 "부모의 뒤"가 같은 자리이므로,
     * 드롭 위치를 해석할 때 함께 후보로 쓴다.
     *
     * @param rowId 행 ID
     * @returns 조상 행 ID 배열(가까운 조상부터)
     */
    getTrailingAncestorIds(rowId: RowId): RowId[];
    /**
     * 노드를 지정한 위치로 옮길 수 있는지 확인한다.
     *
     * @param ids 이동할 행 ID 배열
     * @param targetId 기준 행 ID
     * @param position 기준 행의 앞(before)·뒤(after)·안(inside)
     * @param allowChangeParent 부모 변경 허용 여부
     * @param index createMoveIndex 로 미리 만든 색인. 같은 드래그에서 여러 번 확인할 때 넘기면 전체 순회를 줄인다.
     * @returns 옮길 수 있으면 true
     */
    canMoveNodes(ids: RowId[], targetId: RowId, position: MovePosition, allowChangeParent?: boolean, index?: TreeMoveIndex): boolean;
    /**
     * 노드를 자손과 함께 지정한 위치로 옮긴다.
     * 트리 구조(부모·깊이·형제 순서)와 원본 행의 부모 ID 필드를 함께 바꾼다. History 에는 기록하지 않는다.
     *
     * @param ids 이동할 행 ID 배열. 조상이 함께 들어 있는 노드는 조상을 따라간다.
     * @param targetId 기준 행 ID
     * @param position 기준 행의 앞(before)·뒤(after)·안(inside, 마지막 자식으로 추가)
     * @param allowChangeParent 부모 변경 허용 여부
     * @returns 실제로 옮긴 최상위 행 ID 배열. 옮기지 못했으면 빈 배열
     */
    moveNodes(ids: RowId[], targetId: RowId, position: MovePosition, allowChangeParent?: boolean): RowId[];
}
