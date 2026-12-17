import type { HistoryEntry } from './HistoryManager';
import type { AddRowOptions, CURRENT_MATCH_INFO, MatchedField, RowId, SearchMatchInfo, SearchMode, SearchResult, TreeLoadState, TreeViewItem, ViewItem } from '../types/Common.js';
import type { GridOptions, SortOption } from '../types/GridOptions.js';
import type { FieldSortInfo } from '../types/Header.js';
import type { GridMain } from '../view/GridMain.js';
import { DataManager } from './DataManager';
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
}
