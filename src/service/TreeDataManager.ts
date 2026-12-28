import type { AddHistoryChange, HistoryEntry, RemoveHistoryChange } from './HistoryManager';
import type { ItemStatus, MovePosition } from '@/constants';
import type {
  AddRowOptions,
  CURRENT_MATCH_INFO,
  MatchedField,
  RowId,
  SearchMatchInfo,
  SearchMode,
  SearchResult,
  TreeLoadState,
  TreeViewItem,
  ViewItem,
} from '@/types/Common';
import type { GridOptions, SortOption } from '@/types/GridOptions';
import type { FieldSortInfo } from '@/types/Header';
import type { GridMain } from '@/view/GridMain';
import { ItemStatusMap, MovePositionMap, ROW_FIELD, SearchDirectionMap } from '@/constants';
import { excludeParentCycles } from '@/util/rowInputUtils';
import { gridDataSearch } from '@/util/searchUtils';
import { DataManager } from './DataManager';

const EXPAND_TYPE = {
  USER: 1,
  SEARCH: 2,
};

/**
 * TreeDataManager class
 *
 * @class TreeDataManager
 * @typedef {TreeDataManager}
 */
/** 최상위 노드의 부모를 나타내는 내부 표식 */
const ROOT_PARENT_ID = 'dg$root';

/**
 * 부모 값이 최상위(루트)를 뜻하는지 확인한다.
 * null·undefined·빈 문자열(공백만 있는 경우 포함)과 루트 표식만 최상위로 본다.
 * 0은 실제 노드 ID일 수 있으므로 최상위로 취급하지 않는다.
 */
const isRootParentId = (parentId: unknown): boolean =>
  parentId == null || parentId === ROOT_PARENT_ID || (typeof parentId === 'string' && parentId.trim() === '');

/** 노드 이동 확인용 색인 */
export interface TreeMoveIndex {
  byId: Map<RowId, TreeViewItem>;
  order: Map<RowId, number>;
}

export class TreeDataManager extends DataManager {
  private readonly idViewItemMap = new Map<RowId, TreeViewItem>();

  private readonly idKey: string;
  private readonly pidKey: string;
  private readonly childrenKey: string;
  // 지연 로딩 사용 시 하위 노드 존재 여부 필드명 (lazyLoad가 없으면 undefined)
  private readonly hasChildrenKey?: string;

  // 원본 트리 구조 데이터
  private originalTreeItems: TreeViewItem[] = [];

  // 트리 구조 데이터
  private viewTreeItems: TreeViewItem[] = [];

  // viewTreeItems를 flat 한 데이터
  private flatViewTreeItems: TreeViewItem[] = [];

  //
  private readonly visibleIndexMap = new Map<RowId, number>();

  constructor(opts: GridOptions, gridMain: GridMain) {
    super(opts, gridMain, 'tree');

    const tree = opts.tree;

    this.idKey = tree?.idField ?? 'id';
    this.pidKey = tree?.parentIdField ?? 'pid';
    this.childrenKey = tree?.childrenField ?? 'children';
    this.hasChildrenKey = tree?.lazyLoad ? tree.hasChildrenField ?? 'hasChildren' : undefined;
  }

  /**
   * children이 없는 노드가 지연 로딩 대상인지 확인한다.
   * @param item 원본 행
   */
  private isLazyNode(item: any): boolean {
    return this.hasChildrenKey !== undefined && !!item?.[this.hasChildrenKey];
  }

  /**
   * 지연 로딩이 필요한 노드인지 확인한다. (아직 로드하지 않았거나 이전 로드가 실패한 경우)
   * @param rowId 행 ID
   */
  public needsLoad(rowId: RowId): boolean {
    const state = this.idViewItemMap.get(rowId)?.loadState;
    return state === 'none' || state === 'error';
  }

  public getLoadState(rowId: RowId): TreeLoadState | undefined {
    return this.idViewItemMap.get(rowId)?.loadState;
  }

  public setLoadState(rowId: RowId, state: TreeLoadState) {
    // 검색(hideNonMatched) 중에는 화면 노드가 원본의 복사본이므로 둘 다 갱신한다.
    const nodes = [
      this.idViewItemMap.get(rowId),
      (this.getOriginalViewItems() as TreeViewItem[]).find((node) => node.id === rowId),
    ];
    for (const node of nodes) {
      if (!node) continue;
      node.loadState = state;
      // 로드 실패 시 빈 폴더가 펼쳐진 상태로 남지 않도록 접는다.
      if (state === 'error') node.expanded = 0;
    }
  }

  /**
   * 지연 로딩한 하위 행들을 부모 노드의 자식으로 추가하고 노드를 펼친다.
   * 조회(READ) 상태로 추가하며 History에는 기록하지 않는다.
   *
   * @param parentId 부모 행 ID
   * @param items 불러온 하위 행 배열
   * @returns 부모 노드를 찾았으면 true
   */
  public appendChildren(parentId: RowId, items: any[]): boolean {
    const parent = this.getOriginalTreeViewItems().find((node) => node.id === parentId);
    if (!parent) return false;

    items = this.filterInputItems(Array.isArray(items) ? items : [], true, this.childrenKey, this.idKey);

    const children = this.createTreeViewNodes(items, parent.depth + 1, parent.id, ItemStatusMap.READ);
    parent.children = [...(parent.children ?? []), ...children];
    parent.children.forEach((node, idx) => {
      node.sortOrder = idx;
    });
    parent.isLeaf = parent.children.length === 0;
    parent.loadState = 'loaded';
    parent.expanded = parent.isLeaf ? 0 : EXPAND_TYPE.USER;

    this.setOriginalViewItems(this.getOriginalTreeViewItems());
    this.refreshViewAfterMutation();
    return true;
  }

  /**
   * 트리 노드 렌더링을 위한 데이터 초기화
   * @param items 원본 데이터 배열
   */
  public setItems(items: any[]) {
    items = this.filterInputItems(items, false, this.opts.tree?.isFlatData ? undefined : this.childrenKey, this.idKey);
    let treeItems;
    if (this.opts.tree?.isFlatData) {
      treeItems = this.buildTree(items);
    } else {
      treeItems = items;
    }

    this.clearRowMap();
    const itemInfo = this.convertOriginalTreeToTreeViewItems(treeItems);

    super.setItems(itemInfo.flatItems);

    this.originalTreeItems = itemInfo.treeViewItems;
    this.viewTreeItems = itemInfo.treeViewItems;
    this.setOriginalViewItems(this.getOriginalTreeViewItems());

    this.buildViewItems();
  }

  private getOriginalTreeViewItems(): TreeViewItem[] {
    const result: TreeViewItem[] = [];
    const visit = (nodes: TreeViewItem[]) => {
      for (const node of nodes) {
        result.push(node);
        visit(node.children ?? []);
      }
    };
    visit(this.originalTreeItems);
    return result;
  }

  protected getUnfilteredViewItems(): ViewItem[] {
    return this.getTreeToList(this.originalTreeItems);
  }

  protected refreshViewAfterMutation(): void {
    this.viewTreeItems = this.originalTreeItems;
    super.refreshViewAfterMutation();
  }

  protected syncHistoryViewItems(entry: HistoryEntry, undo: boolean): void {
    const prune = (nodes: TreeViewItem[]): TreeViewItem[] =>
      nodes.filter((node) => {
        if (!this.getRowItem(node.id)) return false;
        node.children = prune(node.children ?? []);
        return true;
      });
    this.originalTreeItems = prune(this.originalTreeItems);
    {
      const changes = undo ? entry.changes.slice().reverse() : entry.changes;
      const restored = changes.filter(
        (change): change is RemoveHistoryChange | AddHistoryChange =>
          change.type === (undo ? 'remove' : 'add') && change.viewItem !== undefined,
      );
      // 부모부터 복원한 뒤 자식을 원래 형제 위치에 연결한다.
      restored.sort((a, b) => (a.viewItem as TreeViewItem).depth - (b.viewItem as TreeViewItem).depth);
      const byId = new Map(this.getOriginalTreeViewItems().map((node) => [node.id, node]));
      for (const change of restored) {
        if (!change.viewItem || byId.has(change.rowId)) continue;
        const node: TreeViewItem = { ...(change.viewItem as TreeViewItem), children: [] };
        const parent = byId.get(node.pid);
        const siblings = parent ? parent.children : this.originalTreeItems;
        siblings.splice(change.index ?? siblings.length, 0, node);
        byId.set(node.id, node);
      }
    }
    const normalize = (nodes: TreeViewItem[]) =>
      nodes.forEach((node, index) => {
        node.sortOrder = index;
        // 아직 로드하지 않은 지연 로딩 노드는 폴더 상태를 유지한다.
        node.isLeaf = !node.children?.length && node.loadState !== 'none' && node.loadState !== 'error';
        normalize(node.children ?? []);
      });
    normalize(this.originalTreeItems);
    this.setOriginalViewItems(this.getOriginalTreeViewItems());
  }

  private convertOriginalTreeToTreeViewItems(treeItems: any[]) {
    let expandDepth = this.opts.tree?.expandDepth ?? 0;
    expandDepth = expandDepth - 1;
    const childrenKey = this.childrenKey;
    const expandedIdSet = new Set(this.opts.tree?.defaultExpandedIds ?? []);

    const rootNodes: TreeViewItem[] = [];

    const flatItems: any[] = [];

    const dfs = (list: any[], depth: number, parentId: RowId, target: TreeViewItem[]): void => {
      let orderIdx = 0;

      for (const item of list) {
        this.initializeRowItem(item, depth, ItemStatusMap.READ);

        const rowId = item[ROW_FIELD.ID];
        this.setRowItem(rowId, item);

        const treeViewItem = {
          id: rowId,
          pid: parentId,
          sortOrder: orderIdx++,
          depth,
          isLeaf: true,
          expanded: depth < expandDepth || expandedIdSet.has(item[this.idKey]) ? EXPAND_TYPE.USER : 0,
        } as TreeViewItem;

        target.push(treeViewItem);

        flatItems.push(item);

        const children = item[childrenKey];

        if (children?.length && children.length > 0) {
          treeViewItem.children = [];
          treeViewItem.isLeaf = false;
          dfs(children, depth + 1, rowId, treeViewItem.children);

          item[childrenKey] = null;
        } else if (this.isLazyNode(item)) {
          // 하위 노드를 아직 불러오지 않은 폴더
          treeViewItem.children = [];
          treeViewItem.isLeaf = false;
          treeViewItem.expanded = 0;
          treeViewItem.loadState = 'none';
        }
      }
    };

    dfs(treeItems, 0, ROOT_PARENT_ID, rootNodes);

    return { flatItems, treeViewItems: rootNodes };
  }

  /**
   * flat → tree
   * @param flatItems items
   * @returns
   */
  private buildTree(flatItems: any[]): any[] {
    flatItems = excludeParentCycles(flatItems, this.idKey, this.pidKey);
    const idKey = this.idKey;
    const pidKey = this.pidKey;
    const childrenKey = this.childrenKey;

    const map = new Map<RowId, any>();
    const roots: any[] = [];

    // 인덱스 생성 + children 초기화
    for (const item of flatItems) {
      item[childrenKey] = [];
      if (item[idKey] != null) map.set(item[idKey], item);
    }

    // 부모-자식 연결
    for (const item of flatItems) {
      const parentId = item[pidKey];

      if (parentId == null) {
        roots.push(item);
        continue;
      }

      const parent = map.get(parentId);

      if (parent) {
        parent[childrenKey].push(item);
      } else {
        roots.push(item);
      }
    }

    return roots;
  }

  /**
   * viewItems
   */
  public buildViewItems() {
    this.setViewItems(this.getTreeToList(this.viewTreeItems));
  }

  /** 현재 정렬 순서를 유지하면서 접힌 하위 행까지 반환한다. */
  public getAllTreeViewItems(): TreeViewItem[] {
    return this.flatViewTreeItems.slice();
  }

  private getTreeToList(items: ViewItem[]): TreeViewItem[] {
    this.visibleIndexMap.clear();
    this.idViewItemMap.clear();
    this.matchOffsetMap.clear();
    const result: TreeViewItem[] = [];
    const flatList: TreeViewItem[] = [];

    const searchEnabled = this.cfg.searchEnabled;

    let offset = 0;
    const dfs = (list: ViewItem[], parentExpanded: boolean) => {
      for (const item of list) {
        const treeItem = item as TreeViewItem;

        const rowId = treeItem.id;

        if (searchEnabled) {
          const matchViewItem = this.getSearchMapItem(rowId);
          if (matchViewItem) {
            this.matchOffsetMap.set(rowId, offset);
            offset += matchViewItem.matchedFields?.length ?? 0;
          }
        }

        this.idViewItemMap.set(rowId, treeItem);

        flatList.push(treeItem);
        if (parentExpanded) {
          this.visibleIndexMap.set(rowId, result.length);
          result.push(treeItem);
        }

        const children = treeItem.children;

        if (children && children.length > 0) {
          dfs(children, parentExpanded && treeItem.expanded > 0);
        }
      }
    };

    dfs(items, true);

    this.flatViewTreeItems = flatList;

    return result;
  }

  /**
   * toggle row expand/collapse
   * @param rowId 행의 ID
   */
  public toggleRow(rowId: RowId) {
    const viewItem = this.idViewItemMap.get(rowId);

    if (viewItem) {
      viewItem.expanded = viewItem?.expanded > 0 ? 0 : EXPAND_TYPE.USER;
      this.buildViewItems();
    }
  }

  /**
   * 모든 행을 접음
   */
  public collapseAll() {
    this.allToggle(false);
  }

  /**
   * 모든 행을 펼침
   */
  public expandAll() {
    this.allToggle(true);
  }

  private allToggle(flag: boolean) {
    function dfs(items: TreeViewItem[]) {
      for (const item of items) {
        if (item.children?.length > 0) {
          item.expanded = flag ? EXPAND_TYPE.USER : 0;
          dfs(item.children);
        }
      }
    }

    dfs(this.viewTreeItems);

    this.buildViewItems();
  }

  /**
   * 특정 행을 펼침
   * @param rowId 펼칠 행의 ID
   * @returns
   */
  public expandRow(rowId: RowId) {
    const treeViewItem = this.idViewItemMap.get(rowId);
    if (!treeViewItem) return;

    this.expandParents(treeViewItem);

    this.buildViewItems();
  }

  private expandParents(item: TreeViewItem, mode = 1): boolean {
    let changed = false;
    let current: TreeViewItem | undefined = item;

    while (current) {
      if (current.expanded < 1) {
        changed = true;
        current.expanded = mode;
      }

      current = this.idViewItemMap.get(current.pid);
    }

    return changed;
  }

  /**
   * 검색
   *
   * @param keyword 검색어
   * @param options 검색 옵션
   * @returns
   */
  public getSearchData(keyword: string, options: SearchMode): SearchResult {
    const originalTreeItems = this.originalTreeItems;

    const searchMatchInfo = this.cfg.searchMatchInfo;
    searchMatchInfo.matchCount = 0;

    const hideNonMatched = options.hideNonMatched;

    options.postProcess = (isMatched: boolean, item: any, viewItem?: ViewItem) => {
      if (!viewItem) return;

      const treeViewItem = viewItem as TreeViewItem;

      if (isMatched) {
        this.addSearchMapItem(treeViewItem.id, treeViewItem);
        searchMatchInfo.matchCount += treeViewItem.matchedFields?.length ?? 0;
      } else {
        treeViewItem.expanded = treeViewItem.expanded % 2 > 0 ? EXPAND_TYPE.USER : 0;
      }
    };

    const dataManager = this.cfg.dataManager;
    const matchItemSet = new Set<RowId>();

    const searchTree = (nodes: TreeViewItem[], depth: number): SearchResult => {
      const matchResult = gridDataSearch(nodes, dataManager, keyword, options);

      if (matchResult.isOriginal) {
        return matchResult;
      }

      const resultNodes: TreeViewItem[] = [];

      for (const node of nodes) {
        const children = node.children ?? [];

        let childResult: SearchResult = {} as SearchResult;

        if (children.length > 0) {
          childResult = searchTree(children, depth + 1);
        }
        const pid = node.pid;
        const isMatched = node.matchedFields?.length || childResult.matchCount > 0 || matchItemSet.has(node.id);

        if (!hideNonMatched) {
          if (isMatched) {
            node.expanded = isMatched ? EXPAND_TYPE.SEARCH : node.expanded;
            if (!matchItemSet.has(pid)) {
              matchItemSet.add(pid);
            }
          }

          resultNodes.push(node);
          continue;
        }

        if (isMatched) {
          const newNode: TreeViewItem = {
            ...node,
            children: (childResult.items ?? []) as TreeViewItem[],
          };
          newNode.expanded = EXPAND_TYPE.SEARCH;

          resultNodes.push(newNode);

          if (!matchItemSet.has(pid)) {
            matchItemSet.add(pid);
          }
        }
      }

      return {
        ...matchResult,
        items: resultNodes,
      };
    };

    const matchResult = searchTree(originalTreeItems, 0);

    this.viewTreeItems = matchResult.items as TreeViewItem[];

    matchResult.items = this.getTreeToList(matchResult.items);
    matchResult.matchCount = searchMatchInfo.matchCount;

    return matchResult;
  }

  public getMatchInfo(searchMatchInfo: SearchMatchInfo, isNew: boolean, options: SearchMode): CURRENT_MATCH_INFO {
    const isNext = options.direction === SearchDirectionMap.NEXT;

    const searchResult = this.flatViewTreeItems;

    const viewItem = this.getSearchMapItem(searchMatchInfo.id);
    if (viewItem) {
      viewItem.isCurrentMatch = false;
    }

    let checkMatchIndex = searchMatchInfo.rowIndex ?? -1;
    checkMatchIndex = checkMatchIndex < 0 ? this.cfg.scroll.startIdx : checkMatchIndex;

    const viewItems = this.getViewItems();
    if (viewItems.length <= checkMatchIndex) {
      checkMatchIndex = 0;
    }

    const viewRowId = viewItems[checkMatchIndex].id;

    checkMatchIndex = searchResult.findIndex((item) => item.id === viewRowId);

    const currentMatchInfo = this.findMatch(isNext, checkMatchIndex, searchMatchInfo, searchResult);

    const matchRowId = currentMatchInfo.id;

    const matchViewItem = this.getSearchMapItem(matchRowId);

    if (matchViewItem) {
      matchViewItem.isCurrentMatch = true;
      currentMatchInfo.matchedFields = matchViewItem.matchedFields ?? [];
    }

    const currentMatchIndex = this.getCurrentMatchIndex(matchRowId);

    this.setCurrentMatchInfo(currentMatchIndex, {
      id: matchRowId,
      rowIndex: currentMatchInfo.rowIndex,
      cellIndex: currentMatchInfo.cellIndex,
    } as CURRENT_MATCH_INFO);

    return currentMatchInfo;
  }

  public createMatchInfo(
    matchId: RowId,
    rowIndex: number,
    cellIndex: number,
    matchedFields: MatchedField[],
  ): CURRENT_MATCH_INFO {
    const matchItem = this.getSearchMapItem(matchId) as TreeViewItem;

    if (matchItem && this.expandParents(matchItem, EXPAND_TYPE.SEARCH)) {
      this.buildViewItems();
    }

    return {
      id: matchId,
      rowIndex: this.visibleIndexMap.get(matchId) ?? -1,
      cellIndex,
      matchedFields,
    };
  }

  /**
   * 정렬
   *
   * @param sortOrders 정렬 정보
   * @param sortOpts 정렬 옵션
   * @returns
   */
  public getSortData(sortOrders: FieldSortInfo[], sortOpts: SortOption): any[] {
    const sortTree = (nodes: TreeViewItem[]) => {
      nodes = this.sortItems(nodes, sortOrders, sortOpts) as TreeViewItem[];

      for (const node of nodes) {
        const treeViewItem = node;
        const children = treeViewItem.children;
        if (children && children.length > 0) {
          treeViewItem.children = sortTree(children);
        }
      }
      return nodes;
    };
    const sortedTree = sortTree(this.viewTreeItems);
    this.viewTreeItems = sortedTree;

    const result = this.getTreeToList(sortedTree);

    if (!this.cfg.searchEnabled) {
      return result;
    }

    const searchMatchInfo = this.cfg.searchMatchInfo;
    const matchId = searchMatchInfo.id;

    const currentMatchIndex = this.getCurrentMatchIndex(matchId);

    this.setCurrentMatchInfo(currentMatchIndex, {
      id: matchId,
      rowIndex: this.cfg.scroll.startIdx,
      cellIndex: searchMatchInfo.cellIndex,
    } as CURRENT_MATCH_INFO);

    return result;
  }

  public getRowIndexById(rowId: RowId) {
    this.expandRow(rowId);

    return this.getViewItemIndex(rowId);
  }

  /**
   * 트리 구조에 신규 행 아이템들을 추가
   *
   * @param items 추가할 아이템 배열
   * @param addOpts 추가 옵션 { rowId?, position? ('before' | 'after' | 'inside') }
   */
  public addItems(items: any[], addOpts: AddRowOptions = {}, status = ItemStatusMap.READ): number {
    if (!items || items.length === 0) return -1;
    items = this.filterInputItems(items, true, this.childrenKey, this.idKey);
    if (items.length === 0) return -1;

    let parentId: RowId = ROOT_PARENT_ID;
    let depth = 0;
    let targetSiblings: TreeViewItem[] = this.originalTreeItems;
    let insertIndex = targetSiblings.length;

    // 1. 기준 위치(targetNode) 탐색 및 삽입 타겟 배열/인덱스/depth 결정
    if (addOpts?.rowId !== undefined) {
      const targetNode = this.getOriginalTreeViewItems().find((node) => node.id === addOpts.rowId);
      if (targetNode) {
        if (addOpts.position === 'inside') {
          // 지정한 행의 자식 노드로 추가
          parentId = targetNode.id;
          depth = targetNode.depth + 1;
          if (!targetNode.children) {
            targetNode.children = [];
          }
          targetNode.isLeaf = false;
          // 추가된 자식이 보일 수 있도록 부모 노드 펼침
          targetNode.expanded = EXPAND_TYPE.USER;
          targetSiblings = targetNode.children;
          insertIndex = targetSiblings.length;
        } else {
          // 'before' 또는 'after': 지정한 행과 동일한 계층(형제 노드)에 추가
          parentId = targetNode.pid;
          depth = targetNode.depth;

          if (isRootParentId(parentId)) {
            targetSiblings = this.originalTreeItems;
          } else {
            const parentNode = this.getOriginalTreeViewItems().find((node) => node.id === parentId);
            targetSiblings = parentNode?.children ?? this.originalTreeItems;
          }

          const foundIdx = targetSiblings.findIndex((node) => node.id === targetNode.id);
          if (foundIdx !== -1) {
            insertIndex = addOpts.position === 'before' ? foundIdx : foundIdx + 1;
          }
        }
      }
    } else if (addOpts?.position === 'before') {
      insertIndex = 0;
    }

    // 2. 신규 트리 노드 생성 및 대상 위치에 삽입
    const newTreeNodes = this.createTreeViewNodes(items, depth, parentId, status);
    targetSiblings.splice(insertIndex, 0, ...newTreeNodes);

    // 3. 형제 노드 간 sortOrder 재정렬
    targetSiblings.forEach((node, idx) => {
      node.sortOrder = idx;
    });

    // 자손을 포함한 한 번의 추가를 하나의 이력으로 기록하고 복원할 형제 위치를 보존한다.
    const ownsHistory = !this.getHistoryManager().isRecording();
    if (ownsHistory) this.beginHistory();
    const recordAdded = (nodes: TreeViewItem[]) => {
      for (const node of nodes) {
        this.addHistory(node.id, this.getRowItem(node.id), node, node.sortOrder);
        recordAdded(node.children ?? []);
      }
    };
    recordAdded(newTreeNodes);
    if (ownsHistory) this.commitHistory();

    // 4. 트리 뷰 갱신
    this.setOriginalViewItems(this.getOriginalTreeViewItems());
    this.refreshViewAfterMutation();

    return insertIndex;
  }

  /**
   * 신규 아이템을 재귀적으로 TreeViewItem으로 변환하고 rowMap에 등록한다.
   *
   * @param list 원본 행 배열
   * @param currentDepth 깊이
   * @param currentPid 부모 행 ID
   * @param status 행 상태
   * @returns 변환된 트리 노드 배열
   */
  private createTreeViewNodes(
    list: any[],
    currentDepth: number,
    currentPid: RowId,
    status: ItemStatus,
  ): TreeViewItem[] {
    let orderIdx = 0;
    const nodes: TreeViewItem[] = [];

    for (const item of list) {
      this.initializeRowItem(item, currentDepth, status);
      const newRowId = item[ROW_FIELD.ID];
      item[this.pidKey] = currentPid;
      this.setRowItem(newRowId, item);

      const children = item[this.childrenKey];
      const hasChildren = Array.isArray(children) && children.length > 0;
      const isLazy = !hasChildren && this.isLazyNode(item);

      const treeNode: TreeViewItem = {
        id: newRowId,
        pid: currentPid,
        sortOrder: orderIdx++,
        depth: currentDepth,
        isLeaf: !hasChildren && !isLazy,
        expanded: 0,
        children: [],
      };

      if (isLazy) treeNode.loadState = 'none';

      if (hasChildren) {
        treeNode.children = this.createTreeViewNodes(children, currentDepth + 1, newRowId, status);
        item[this.childrenKey] = null;
      }

      nodes.push(treeNode);
    }

    return nodes;
  }

  /**
   * 행 삭제 구현
   * @param ids 삭제할 행의 ID 배열
   * @returns 삭제된 행 ID 배열
   */
  public removeItems(ids: RowId[]): RowId[] {
    if (!ids || ids.length === 0) return [];

    const originalNodes = this.getOriginalTreeViewItems();
    if (this.opts.deleteMode === 'soft') {
      for (const id of ids) {
        if (!originalNodes.some((node) => node.id === id)) throw new Error(`Row not found: ${id}`);
      }
    }
    const removeSet = new Set(ids);
    const removedIds: RowId[] = [];

    const collect = (nodes: TreeViewItem[], removeParent = false) => {
      let removedBefore = 0;
      nodes.forEach((node, index) => {
        const remove = removeParent || removeSet.has(node.id);
        if (remove) {
          removedIds.push(node.id);
          if (this.opts.deleteMode !== 'soft') this.removeHistory(node.id, node, index - removedBefore);
          removedBefore++;
        }
        collect(node.children ?? [], remove);
      });
    };
    if (this.opts.deleteMode === 'soft') {
      collect(this.originalTreeItems);

      // 저장한 적 없는 추가 행은 옵션(softDeleteNewRows: false)에 따라 실제로 제거한다.
      const newSet = new Set(this.getUnsavedNewRowIds(removedIds));
      if (newSet.size === 0) return this.removeSoftItem(removedIds);

      return this.removeSoftWithNewRows(removeSet, newSet);
    }
    const ownsHistory = !this.getHistoryManager().isRecording();
    if (ownsHistory) this.beginHistory();
    collect(this.originalTreeItems);
    for (const id of removedIds) this.deleteRowItem(id);
    if (ownsHistory) this.commitHistory();
    if (!removedIds.length) return [];
    this.syncHistoryViewItems({ changes: [] }, false);
    this.refreshViewAfterMutation();
    return removedIds;
  }

  /**
   * soft 삭제에서 저장한 적 없는 추가 행은 실제로 제거하고 나머지는 삭제 표시한다.
   * 자손에 저장된 행이 있는 추가 행은 자손이 부모를 잃지 않도록 삭제 표시로 남긴다.
   *
   * @param removeSet 삭제 요청한 행 ID
   * @param newSet 삭제 대상 가운데 저장한 적 없는 추가 행 ID
   * @returns 삭제 표시하거나 제거한 행 ID 배열
   */
  private removeSoftWithNewRows(removeSet: Set<RowId>, newSet: Set<RowId>): RowId[] {
    const isAllNew = (node: TreeViewItem): boolean => newSet.has(node.id) && (node.children ?? []).every(isAllNew);
    const softIds: RowId[] = [];
    const hardIds: RowId[] = [];
    const ownsHistory = !this.getHistoryManager().isRecording();
    if (ownsHistory) this.beginHistory();

    const split = (nodes: TreeViewItem[], removeParent = false, hardParent = false) => {
      let removedBefore = 0;
      nodes.forEach((node, index) => {
        const remove = removeParent || removeSet.has(node.id);
        const hard = remove && (hardParent || isAllNew(node));
        if (hard) {
          hardIds.push(node.id);
          this.removeHistory(node.id, node, index - removedBefore);
          removedBefore++;
        } else if (remove) {
          softIds.push(node.id);
        }
        split(node.children ?? [], remove, hard);
      });
    };

    try {
      split(this.originalTreeItems);
      const changedIds = this.removeSoftItem(softIds);
      for (const id of hardIds) this.deleteRowItem(id);
      if (ownsHistory) this.commitHistory();

      if (hardIds.length > 0) {
        this.syncHistoryViewItems({ changes: [] }, false);
        this.refreshViewAfterMutation();
      }

      return [...changedIds, ...hardIds];
    } catch (error) {
      if (ownsHistory) this.rollbackHistory();

      throw error;
    }
  }

  /**
   * 삭제 표시를 푼다. 지정한 행의 자손도 함께 풀고, 삭제 표시된 조상이 있으면 조상도 푼다.
   * (삭제 표시된 부모 아래에 살아 있는 행이 남지 않도록 removeItems 와 같은 범위를 유지한다.)
   *
   * @param ids 삭제 표시를 풀 행 ID 배열
   * @returns 실제로 풀린 행 ID 배열
   */
  public restoreItems(ids: RowId[]): RowId[] {
    if (!ids || ids.length === 0) return [];

    const byId = new Map(this.getOriginalTreeViewItems().map((node) => [node.id, node]));
    const targetIds = new Set<RowId>();
    const addDescendants = (node: TreeViewItem) => {
      targetIds.add(node.id);
      (node.children ?? []).forEach(addDescendants);
    };

    for (const id of ids) {
      const node = byId.get(id);
      if (!node) throw new Error(`Row not found: ${id}`);
      addDescendants(node);

      for (let parent = byId.get(node.pid); parent; parent = byId.get(parent.pid)) {
        targetIds.add(parent.id);
      }
    }

    // 트리 순서(부모 → 자식)로 넘긴다.
    return super.restoreItems([...byId.keys()].filter((id) => targetIds.has(id)));
  }

  /**
   * 이동할 노드를 정리한다.
   * 없는 행은 빼고, 조상이 함께 선택된 노드는 조상을 따라가므로 제외하며, 트리 순서로 정렬한다.
   *
   * @param ids 이동할 행 ID 배열
   * @param byId 전체 노드 조회용 Map
   * @param order 트리 순서(행 ID → 순번)
   * @returns 실제로 옮길 최상위 노드 배열
   */
  private resolveMoveNodes(ids: RowId[], byId: Map<RowId, TreeViewItem>, order: Map<RowId, number>): TreeViewItem[] {
    const idSet = new Set(ids);
    const nodes: TreeViewItem[] = [];

    for (const id of idSet) {
      const node = byId.get(id);
      if (!node) continue;

      let ancestor = byId.get(node.pid);
      while (ancestor && !idSet.has(ancestor.id)) ancestor = byId.get(ancestor.pid);
      if (!ancestor) nodes.push(node);
    }

    return nodes.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  }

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
  private planMoveNodes(
    ids: RowId[],
    targetId: RowId,
    position: MovePosition,
    allowChangeParent: boolean,
    index: TreeMoveIndex = this.createMoveIndex(),
  ) {
    const { byId, order } = index;

    const target = byId.get(targetId);
    const nodes = this.resolveMoveNodes(ids, byId, order);
    if (!target || nodes.length === 0) return undefined;

    // 기준 행이 이동 대상이거나 이동 대상의 자손이면 이동할 수 없다.
    const moveSet = new Set(nodes.map((node) => node.id));
    for (let current: TreeViewItem | undefined = target; current; current = byId.get(current.pid)) {
      if (moveSet.has(current.id)) return undefined;
    }

    const inside = position === MovePositionMap.INSIDE;
    if (inside && (target.loadState === 'none' || target.loadState === 'loading' || target.loadState === 'error')) {
      return undefined;
    }

    const parent = inside ? target : byId.get(target.pid);
    const parentId: RowId = parent ? parent.id : ROOT_PARENT_ID;
    const sameParent = (node: TreeViewItem) => (byId.has(node.pid) ? node.pid : ROOT_PARENT_ID) === parentId;

    const keepParent = nodes.every(sameParent);
    if (!allowChangeParent && !keepParent) return undefined;

    // 정렬 중에는 형제 순서를 정렬이 정하므로 같은 부모 안에서의 순서 변경은 의미가 없다.
    if (keepParent && this.isSortApplied()) return undefined;

    // 이미 그 자리에 있으면 옮길 것이 없다.
    const siblings = parent ? parent.children ?? [] : this.originalTreeItems;
    const rest = siblings.filter((node) => !moveSet.has(node.id));
    let insertIndex = rest.length;
    if (!inside) {
      const targetIndex = rest.indexOf(target);
      insertIndex = position === MovePositionMap.BEFORE ? targetIndex : targetIndex + 1;
    }
    const moved = [...rest.slice(0, insertIndex), ...nodes, ...rest.slice(insertIndex)];
    const unchanged = moved.length === siblings.length && moved.every((node, index) => node === siblings[index]);
    if (unchanged) return undefined;

    return { nodes, parent, parentId, moved, byId };
  }

  /**
   * 노드 이동 확인에 쓰는 색인(행 ID → 노드, 행 ID → 트리 순번)을 만든다.
   * 전체 노드를 한 번 순회하므로 드래그를 시작할 때 한 번 만들어 canMoveNodes 에 넘긴다.
   * 트리 구조가 바뀌면 다시 만들어야 한다.
   */
  public createMoveIndex(): TreeMoveIndex {
    const byId = new Map<RowId, TreeViewItem>();
    const order = new Map<RowId, number>();
    this.getOriginalTreeViewItems().forEach((node, index) => {
      byId.set(node.id, node);
      order.set(node.id, index);
    });
    return { byId, order };
  }

  /**
   * 지정한 행으로 끝나는 조상들을 가까운 순서로 반환한다.
   * 행이 부모의 마지막 자식이면 화면에서 "그 행의 뒤"와 "부모의 뒤"가 같은 자리이므로,
   * 드롭 위치를 해석할 때 함께 후보로 쓴다.
   *
   * @param rowId 행 ID
   * @returns 조상 행 ID 배열(가까운 조상부터)
   */
  public getTrailingAncestorIds(rowId: RowId): RowId[] {
    const result: RowId[] = [];
    let node = this.idViewItemMap.get(rowId);

    while (node) {
      const parent = this.idViewItemMap.get(node.pid);
      const siblings = parent?.children;
      if (!parent || !siblings || siblings[siblings.length - 1] !== node) break;
      result.push(parent.id);
      node = parent;
    }

    return result;
  }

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
  public canMoveNodes(
    ids: RowId[],
    targetId: RowId,
    position: MovePosition,
    allowChangeParent = false,
    index?: TreeMoveIndex,
  ): boolean {
    return this.planMoveNodes(ids, targetId, position, allowChangeParent, index) !== undefined;
  }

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
  public moveNodes(ids: RowId[], targetId: RowId, position: MovePosition, allowChangeParent = false): RowId[] {
    const plan = this.planMoveNodes(ids, targetId, position, allowChangeParent);
    if (!plan) return [];

    const { nodes, parent, parentId, moved, byId } = plan;
    const moveSet = new Set(nodes.map((node) => node.id));
    const sorted = this.isSortApplied();

    // 1. 이전 부모에서 떼어 낸다.
    const oldParents = new Set<TreeViewItem>();
    for (const node of nodes) {
      const oldParent = byId.get(node.pid);
      if (oldParent && oldParent !== parent) oldParents.add(oldParent);
    }
    this.originalTreeItems = this.originalTreeItems.filter((node) => !moveSet.has(node.id));
    for (const oldParent of oldParents) {
      oldParent.children = (oldParent.children ?? []).filter((node) => !moveSet.has(node.id));
      if (!sorted) {
        oldParent.children.forEach((node, index) => {
          node.sortOrder = index;
        });
      }
      if (oldParent.children.length === 0) {
        oldParent.isLeaf = true;
        oldParent.expanded = 0;
      }
    }

    // 2. 새 위치에 넣는다.
    if (parent) {
      parent.children = moved;
      parent.isLeaf = false;
      // 안으로 넣은 행이 보이도록 부모를 펼친다.
      if (position === MovePositionMap.INSIDE) parent.expanded = EXPAND_TYPE.USER;
    } else {
      this.originalTreeItems = moved;
    }
    if (sorted) {
      // 정렬 중에는 배열 순서가 정렬 순서이므로 기존 형제의 원래 순번은 두고, 옮긴 노드만 맨 뒤 순번을 준다.
      let last = moved.reduce((max, node) => (moveSet.has(node.id) ? max : Math.max(max, node.sortOrder ?? -1)), -1);
      for (const node of nodes) node.sortOrder = ++last;
    } else {
      moved.forEach((node, index) => {
        node.sortOrder = index;
      });
    }

    // 3. 옮긴 노드와 자손의 부모·깊이를 고친다.
    const parentItem = parent ? this.getRowItem(parent.id) : undefined;
    const parentValue = parentItem ? parentItem[this.idKey] ?? parent!.id : null;
    const writeParentField = this.opts.tree?.isFlatData === true;
    const baseDepth = parent ? parent.depth + 1 : 0;

    const updateDepth = (node: TreeViewItem, depth: number) => {
      node.depth = depth;
      const item = this.getRowItem(node.id);
      if (item) item[ROW_FIELD.DEPTH] = depth;
      for (const child of node.children ?? []) updateDepth(child, depth + 1);
    };

    for (const node of nodes) {
      const item = this.getRowItem(node.id);
      // 부모 ID 필드는 평탄 데이터이거나 이미 그 필드를 가진 행에만 기록한다.
      if (node.pid !== parentId && item && (writeParentField || this.pidKey in item)) {
        item[this.pidKey] = parentValue;
      }
      node.pid = parentId;
      updateDepth(node, baseDepth);
    }

    // 4. 화면 갱신
    this.setOriginalViewItems(this.getOriginalTreeViewItems());
    this.refreshViewAfterMutation();

    return nodes.map((node) => node.id);
  }
}
