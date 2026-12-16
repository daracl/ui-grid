import type { AddHistoryChange, HistoryEntry, RemoveHistoryChange } from './HistoryManager';
import type { ItemStatus } from '@/constants';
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
import { ItemStatusMap, ROW_FIELD, SearchDirectionMap } from '@/constants';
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
      return this.removeSoftItem(removedIds);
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
}
