import type {
  AddRowOptions,
  CURRENT_MATCH_INFO,
  MatchedField,
  RowId,
  SearchMatchInfo,
  SearchMode,
  SearchResult,
  ViewItem,
} from '@/types/Common';
import type { GridOptions, PagingParam, SortOption } from '@/types/GridOptions';
import type { FieldSortInfo } from '@/types/Header';
import type { GridMain } from '@/view/GridMain';
import { ItemStatusMap, ROW_FIELD, SearchDirectionMap } from '@/constants';
import { DataManager } from '@/service/DataManager';
import { getPagingParamToPagingInfo } from '@/util/pagingUtil';
import { gridDataSearch } from '@/util/searchUtils';
import { arrayCopy } from '@/util/utils';

export class ListDataManager extends DataManager {
  private pagingViewItems: ViewItem[] = [];
  constructor(opts: GridOptions, gridMain: GridMain, type = 'list') {
    super(opts, gridMain, type);
  }

  /**
   * init item
   * @param items items
   * @param depth depth
   * @returns
   */
  private initItems(items: any[], depth = 0): any[] {
    let orderIdx = 0;
    const viewItems: ViewItem[] = [];

    this.clearRowMap();

    items.forEach((item) => {
      this.initializeRowItem(item, depth, ItemStatusMap.READ);

      const rowId = item[ROW_FIELD.ID];
      viewItems.push({
        id: rowId,
        sortOrder: orderIdx++,
      });
      this.setRowItem(rowId, item);
    });

    return viewItems;
  }

  public setItems(items: any[]) {
    items = this.filterInputItems(items);
    const viewItemIds = this.initItems(items);

    super.setItems(items);
    super.setOriginalViewItems(viewItemIds);

    this.applyViewItems(viewItemIds);
  }

  public getPagingViewItems(): ViewItem[] {
    return this.pagingViewItems;
  }

  protected applyViewItems(items: ViewItem[]): void {
    this.pagingViewItems = items.slice();
    this.updatePagingAndViewItems(this.pagingViewItems);
  }

  /**
   * 페이징 옵션 여부에 따라 현재 ViewItems 및 페이징 정보를 업데이트합니다.
   */
  private updatePagingAndViewItems(viewItemIds: ViewItem[]): void {
    const footerOpts = this.opts.footer;
    if (footerOpts?.enabled && footerOpts.paging?.enabled) {
      const itemLength = viewItemIds.length;
      const pagingParam = this.opts.paging;
      const externalPaging = Boolean(footerOpts.paging.callback);
      const pagingInfo = getPagingParamToPagingInfo(
        {
          ...pagingParam,
          page: this.cfg.paging?.page ?? pagingParam?.page,
          totalCount: externalPaging ? pagingParam?.totalCount ?? itemLength : itemLength,
        } as PagingParam,
        itemLength,
      );

      this.gridMain.setPaging(pagingInfo);
      if (externalPaging) {
        this.setViewItems(viewItemIds);
      } else {
        const pageSize = pagingInfo.pageSize;
        const startIdx = (pagingInfo.page - 1) * pageSize;

        const viewItems = arrayCopy(viewItemIds, startIdx, startIdx + pageSize);

        this.setViewItems(viewItems);
      }
    } else {
      this.setViewItems(viewItemIds);
    }
  }

  getSearchData(keyword: string, options: SearchMode): SearchResult {
    const items = this.getOriginalViewItems();

    this.matchOffsetMap.clear();

    // ID 0이나 빈 값도 실제 행 ID일 수 있으므로 '아직 없음'은 undefined로 구분한다.
    let firstMatchId: RowId | undefined;
    let offset = 0;
    options.postProcess = (isMatched: boolean, item: any, viewItem?: ViewItem) => {
      if (!isMatched || !viewItem) return;

      const id = viewItem.id;
      if (firstMatchId === undefined) {
        firstMatchId = viewItem.id;
      }

      this.matchOffsetMap.set(id, offset);
      offset += viewItem.matchedFields?.length ?? 0;

      this.addSearchMapItem(viewItem.id, viewItem);
    };

    const result = gridDataSearch(items, this.cfg.dataManager, keyword, options);

    if (firstMatchId !== undefined) {
      const firstItem = this.getSearchMapItem(firstMatchId);
      if (firstItem) firstItem.isCurrentMatch = true;
    }
    return result;
  }

  public getSortData(sortOrders: FieldSortInfo[], sortOpts: SortOption): ViewItem[] {
    const source = this.getPagingViewItems();
    // 검색 결과는 전체 정렬 캐시에서 골라 쓸 수 있으면 다시 정렬하지 않는다.
    const sortData = (this.cfg.searchEnabled ? this.reuseFullSortSubset(source, sortOrders, sortOpts) : null)
      ?? this.sortItems(source, sortOrders, sortOpts);
    if (!this.cfg.searchEnabled) {
      return sortData;
    }

    const searchMatchInfo = this.cfg.searchMatchInfo;
    const matchId = searchMatchInfo.id ?? '';

    let currentMatchIndex = 0;
    let matchRowIndex = -1;

    this.matchOffsetMap.clear();

    let offset = 0;
    for (let i = 0; i < sortData.length; i++) {
      const id = sortData[i].id;

      const matchViewItem = this.getSearchMapItem(id);
      if (matchViewItem) {
        this.matchOffsetMap.set(id, offset);

        offset += matchViewItem.matchedFields?.length ?? 0;
      }

      if (matchRowIndex !== -1) {
        continue;
      }

      // matchId가 ''이면 현재 일치 행이 없다는 뜻이다.
      if (matchId !== '' && id === matchId) {
        matchRowIndex = i;
      }
    }

    currentMatchIndex = this.getCurrentMatchIndex(matchId);

    this.setCurrentMatchInfo(currentMatchIndex, {
      id: matchId,
      rowIndex: matchRowIndex,
      cellIndex: searchMatchInfo.cellIndex,
    } as CURRENT_MATCH_INFO);

    return sortData;
  }

  public getMatchInfo(searchMatchInfo: SearchMatchInfo, isNew: boolean, options: SearchMode): CURRENT_MATCH_INFO {
    const isNext = options.direction === SearchDirectionMap.NEXT;

    const searchResult = this.getViewItems();

    const viewItem = this.getSearchMapItem(searchMatchInfo.id);
    if (viewItem) {
      viewItem.isCurrentMatch = false;
    }

    let checkMatchIndex = searchMatchInfo.rowIndex ?? -1;
    checkMatchIndex = checkMatchIndex < 0 ? this.cfg.scroll.startIdx : checkMatchIndex;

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
    return {
      id: matchId,
      rowIndex,
      cellIndex,
      matchedFields,
    };
  }

  public getRowIndexById(rowId: RowId) {
    return this.getViewItemIndex(rowId);
  }

  /**
   * 신규 행 아이템들을 지정된 기준 위치(rowId, position)에 추가
   *
   * @param items 추가할 아이템 배열
   * @param addOpts AddRowOptions { rowId?, position? }
   */
  public addItems(items: any[], addOpts: AddRowOptions = { position: 'after' }, status = ItemStatusMap.READ): number {
    if (!items || items.length === 0) return -1;
    items = this.filterInputItems(items, true);
    if (items.length === 0) return -1;

    const originalViewItems = [...this.getOriginalViewItems()];
    let targetIndex = originalViewItems.length; // 기본값: 리스트 맨 끝

    const isPositionBefore = addOpts?.position === 'before';

    // 삽입 위치(targetIndex) 계산
    const addRowId = addOpts?.rowId;
    if (addRowId !== undefined) {
      const foundIdx = originalViewItems.findIndex((v) => v.id === addRowId);
      if (foundIdx !== -1) {
        if (isPositionBefore) {
          targetIndex = foundIdx;
        } else {
          // 'after' 또는 'inside' (단순 리스트 형태에서는 기준 행 다음 위치에 삽입)
          targetIndex = foundIdx + 1;
        }
      }
    } else if (isPositionBefore) {
      // addRowId가 없고 position이 'before'인 경우 가장 맨 앞으로 설정
      targetIndex = 0;
    }

    // ViewItem 생성
    const newViewItems: ViewItem[] = items.map((item) => {
      this.initializeRowItem(item, 0, status);
      const rowId = item[ROW_FIELD.ID];
      this.setRowItem(rowId, item);

      // History
      this.addHistory(rowId, item);

      return {
        id: rowId,
        sortOrder: 0,
      };
    });

    // 신규 ViewItem 추가
    originalViewItems.splice(targetIndex, 0, ...newViewItems);

    // 재정렬
    originalViewItems.forEach((vItem, idx) => {
      vItem.sortOrder = idx;
    });

    // 갱신. 정렬이 켜져 있으면 전체를 다시 정렬하지 않고 추가한 행만 제자리에 끼워 넣는다.
    this.setOriginalViewItems(originalViewItems);
    if (!this.applyIncrementalMutation(newViewItems)) this.refreshViewAfterMutation();

    return targetIndex;
  }

  /**
   * ID 목록에 해당하는 행들을 삭제
   *
   * @param ids 삭제할 행 ID 배열
   * @returns 실제 삭제된 행 ID 배열
   */
  public removeItems(ids: RowId[]): RowId[] {
    if (!ids || ids.length === 0) return [];

    if (this.opts.deleteMode !== 'soft') return this.removeHardItems(ids);

    // 저장한 적 없는 추가 행은 옵션(softDeleteNewRows: false)에 따라 실제로 제거한다.
    const newIds = this.getUnsavedNewRowIds(ids);
    if (newIds.length === 0) return this.removeSoftItem(ids);

    const newSet = new Set(newIds);
    const ownsHistory = !this.getHistoryManager().isRecording();
    if (ownsHistory) this.beginHistory();

    try {
      // 없는 ID 검증은 removeSoftItem 이 변경 전에 수행한다.
      const softIds = this.removeSoftItem(ids.filter((id) => !newSet.has(id)));
      const hardIds = this.removeHardItems(newIds);
      if (ownsHistory) this.commitHistory();

      return [...softIds, ...hardIds];
    } catch (error) {
      if (ownsHistory) this.rollbackHistory();

      throw error;
    }
  }

  /**
   * ID 목록에 해당하는 행들을 실제로 제거
   *
   * @param ids 삭제할 행 ID 배열
   * @returns 실제 삭제된 행 ID 배열
   */
  private removeHardItems(ids: RowId[]): RowId[] {
    const removeSet = new Set(ids);
    const originalViewItems = this.getOriginalViewItems();
    const removedIds: RowId[] = [];
    const remainingViewItems: ViewItem[] = [];

    const ownsHistory = !this.getHistoryManager().isRecording();
    if (ownsHistory) this.beginHistory();
    // 제거
    originalViewItems.forEach((viewItem, index) => {
      const rowId = viewItem.id;
      if (removeSet.has(rowId)) {
        // DataManager 내 데이터 삭제 처리
        this.removeHistory(rowId, viewItem, index - removedIds.length);
        removedIds.push(rowId);
        this.deleteRowItem(rowId);
      } else {
        remainingViewItems.push(viewItem);
      }
    });
    if (ownsHistory) this.commitHistory();

    if (removedIds.length === 0) return [];

    // 재정렬
    remainingViewItems.forEach((vItem, idx) => {
      vItem.sortOrder = idx;
    });

    // 갱신. 정렬된 목록에서 삭제는 순서가 유지되므로 전체를 다시 정렬하지 않는다.
    this.setOriginalViewItems(remainingViewItems);
    if (!this.applyIncrementalMutation([], new Set(removedIds))) this.refreshViewAfterMutation();

    return removedIds;
  }

  public expandRow(_rowId: RowId) {
    // not used
  }
}
