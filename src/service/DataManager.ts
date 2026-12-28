import type {
  AddHistoryChange,
  HistoryChange,
  HistoryEntry,
  HistorySelection,
  RemoveHistoryChange,
  UpdateHistoryChange,
} from './HistoryManager';
import type { ItemStatus } from '@/constants';
import type {
  AddRowOptions,
  CURRENT_MATCH_INFO,
  MatchedField,
  RowId,
  RowSelectOptions,
  SearchMatchInfo,
  SearchMode,
  SearchResult,
  ViewItem,
} from '@/types/Common';
import type { Selection, SelectionRange } from '@/types/GridConfig';
import type { FieldItem } from '@/types/GridField';
import type { GridOptions, SortOption } from '@/types/GridOptions';
import type { FieldSortInfo } from '@/types/Header';
import type { GridMain } from '@/view/GridMain';
import { ItemStatusMap, ROW_FIELD, ROW_KEY_PREFIX } from '@/constants';
import { getScrollDirectionCode } from '@/util/gridUtils';
import { filterInputRows } from '@/util/rowInputUtils';
import { compareCachedValue, getSortValues, isArray, isSameValue, multiSort } from '@/util/utils';
import { merge } from '../util/utils';
import {
  HistoryManager,
} from './HistoryManager';

/** 저장 요청 시점의 행 스냅샷 */
export interface ChangeSnapshotEntry {
  rowId: RowId;
  status: ItemStatus;
  /** 요청 시점의 행 데이터(내부 관리 필드 제외) */
  data: Record<string, any>;
  /** 행 ID 필드 값. 서버 응답의 idMap·failed와 매칭한다. */
  key: RowId;
  /** 서버에 저장된 적 없는 신규 행. 서버 요청 없이 로컬에서만 제거한다. */
  localOnly: boolean;
}

/** 스냅샷을 서버 저장 포맷으로 변환한다. 삭제는 부모보다 자식을 먼저 보내도록 역순으로 담는다. */
export const toChangeSet = (entries: ChangeSnapshotEntry[]) => {
  const changes: { created: Record<string, any>[]; updated: Record<string, any>[]; deleted: Record<string, any>[] } = {
    created: [],
    updated: [],
    deleted: [],
  };

  for (const entry of entries) {
    if (entry.status === ItemStatusMap.CREATE) changes.created.push(entry.data);
    else if (entry.status === ItemStatusMap.MODIFY) changes.updated.push(entry.data);
    else if (entry.status === ItemStatusMap.DELETE) changes.deleted.push(entry.data);
  }

  changes.deleted.reverse();
  return changes;
};

/** 증분 정렬로 처리하는 최대 추가 행 수. 이보다 많으면 전체를 다시 정렬한다. */
const INCREMENTAL_ADD_LIMIT = 64;

export abstract class DataManager {
  protected readonly rowHeight;
  protected readonly rowIdField;

  protected readonly cfg;

  private originalItems: any[] = [];
  private originalViewItems: ViewItem[] = [];

  private viewItems: ViewItem[] = [];

  private sortBaseItems: any[] = [];

  private beforeKeyword: string;
  private beforeSearchMode: SearchMode;
  private beforeSearchSortInfo: string;
  private searchDirty = true;

  // 정렬 순서 정보
  private sortOrders: FieldSortInfo[] = [];

  // 정렬 정보
  private sortOpts: SortOption;

  // 전체 행을 정렬한 결과. 검색을 해제할 때 정렬 기준 값이 그대로면 다시 정렬하지 않고 재사용한다.
  private fullSortCache: { signature: string; items: ViewItem[]; values: unknown[][] } | null = null;

  // search item
  private readonly searchMap = new Map<RowId, ViewItem>();

  // all item info
  private readonly rowMap = new Map<RowId, any>();

  // row check item row id
  private readonly rowCheckSet = new Set<RowId>();

  // 아직 서버에 저장되지 않은 신규 행. soft 삭제로 상태가 D로 바뀌어도 신규 행임을 구분한다.
  private readonly createdRowIds = new Set<RowId>();

  // search match
  protected readonly matchOffsetMap = new Map<RowId, number>();

  private beforeDataRowLength = -1;

  /** Undo / Redo History */
  private readonly history: HistoryManager;

  constructor(protected opts: GridOptions, protected gridMain: GridMain, protected type: string) {
    this.cfg = gridMain.config();
    this.rowHeight = this.cfg.rowHeight;
    this.rowIdField = this.cfg.rowIdField;
    this.history = new HistoryManager();
  }

  /**
   * UUID
   * @returns
   */
  protected generateUUID(): string {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxx-xxxx-xxxx-xxxx'.replace(/[x]/g, () => ((Math.random() * 16) | 0).toString(16));
  }

  /**
   * CUD 모드 변경.
   * new = create, modify = update, remove = delete
   */
  public setChangeValue(
    rowItem: any,
    field: FieldItem,
    newValue: any,
    applyValue?: (rowItem: any, field: FieldItem, newValue: any) => boolean | void,
  ): boolean {
    const fieldName = field.name;
    const beforeValue = rowItem[fieldName];
    const beforeStatus = rowItem[ROW_FIELD.CUD];

    if (applyValue) {
      const result = applyValue(rowItem, field, newValue);
      if (result === false) {
        return false;
      }
    } else {
      rowItem[fieldName] = newValue;
    }

    const afterValue = rowItem[fieldName];

    if (isSameValue(beforeValue, afterValue)) {
      return false;
    }

    if (rowItem[ROW_FIELD.CUD] === ItemStatusMap.READ) {
      this.setItemStatus(rowItem, ItemStatusMap.MODIFY);
    }

    const afterStatus = rowItem[ROW_FIELD.CUD];
    const rowId = rowItem[ROW_FIELD.ID];
    const changeSelection = this.createHistorySelectionByChange(rowId, field);

    // Transaction 중에는 HistoryManager가 Selection을 무시하고
    // commitHistory() 시점의 Selection을 afterSelection으로 기록합니다.
    this.history.add(
      {
        type: 'update',
        rowId,
        fieldName,
        beforeValue,
        afterValue,
        beforeStatus,
        afterStatus,
      },
      changeSelection,
      changeSelection,
    );

    return true;
  }

  /** 외부 데이터의 부분 행을 반영한다. 편집 상태와 History는 변경하지 않는다. */
  public updateItems(items: Record<string, any>[]): number {
    const idField = this.rowIdField;
    if (idField === ROW_FIELD.ID) throw new Error('updateItems requires rowIdField');

    const seen = new Set<RowId>();
    const updates = items.map((changes) => {
      if (!changes || typeof changes !== 'object' || Array.isArray(changes)) {
        throw new Error('updateItems requires row objects');
      }
      const id = changes[idField] as RowId;
      if ((typeof id !== 'string' && typeof id !== 'number') || seen.has(id)) {
        throw new Error('updateItems requires unique row IDs');
      }
      seen.add(id);
      const row = this.getRowItem(id);
      if (!row) throw new Error(`Row not found: ${id}`);
      const keys = Object.keys(changes).filter((key) => key !== idField);
      if (keys.some((key) => key.startsWith(ROW_KEY_PREFIX))) {
        throw new Error('updateItems cannot change internal fields');
      }
      return { row, changes, keys };
    });

    const changedList: { row: Record<string, any>; keys: string[] }[] = [];
    for (const { row, changes, keys } of updates) {
      const changedKeys: string[] = [];
      for (const key of keys) {
        if (isSameValue(row[key], changes[key])) continue;
        row[key] = changes[key];
        changedKeys.push(key);
      }
      if (changedKeys.length > 0) changedList.push({ row, keys: changedKeys });
    }
    if (changedList.length > 0) {
      if (!this.applyIncrementalUpdate(changedList)) this.refreshViewAfterMutation();
      this.gridMain.refreshBody(true, 'updateItems');
    }
    return changedList.length;
  }

  /**
   * 정렬이 켜져 있을 때 소량의 행 수정을 전체 재정렬 없이 반영한다.
   *
   * 정렬 기준 값이 바뀌지 않았으면 순서를 그대로 두고, 바뀐 행이 적으면 그 행만 빼서 제자리에 다시 끼운다.
   * 조건은 applyIncrementalMutation 과 같다(목록형, 검색·페이징·사용자 정렬 함수 없음).
   *
   * @param changedList 값이 바뀐 행과 바뀐 필드 이름
   * @returns 반영했으면 true, 전체 갱신이 필요하면 false
   */
  private applyIncrementalUpdate(changedList: { row: Record<string, any>; keys: string[] }[]): boolean {
    const orders = this.sortOrders;
    const sortOpts = this.sortOpts;
    const footer = this.opts.footer;

    if (
      this.type !== 'list'
      || orders.length === 0
      || !sortOpts
      || sortOpts.customSorting
      || this.cfg.searchEnabled
      || (footer?.enabled && footer.paging?.enabled)
    ) {
      return false;
    }

    // getValue 로 정렬하는 컬럼은 다른 필드 값에 따라 달라질 수 있어 수정된 행을 모두 다시 배치한다.
    const isComputed = orders.some((order) => order.isValue || order.field?.getValue);
    const sortNames = new Set(orders.map((order) => order.name));
    const movedIds = new Set<RowId>();
    for (const { row, keys } of changedList) {
      if (isComputed || keys.some((key) => sortNames.has(key))) movedIds.add(row[ROW_FIELD.ID]);
    }

    if (movedIds.size === 0) {
      // 순서가 그대로이므로 목록은 두고, 목록 갱신 때 함께 하던 처리만 한다.
      this.searchDirty = true;
      this.gridMain.getSummary()?.drawData();

      return true;
    }
    if (movedIds.size > INCREMENTAL_ADD_LIMIT) return false;

    const moved = this.getPagingViewItems().filter((viewItem) => movedIds.has(viewItem.id));
    if (moved.length !== movedIds.size) return false;

    return this.applyIncrementalMutation(moved, movedIds);
  }

  /**
   * item 상태값 변경.
   *
   * @param item row item
   * @param status item status
   */
  public setItemStatus(item: any, status: ItemStatus) {
    const beforeValue = item[ROW_FIELD.CUD];
    if (beforeValue === status) return;
    item[ROW_FIELD.CUD] = status;
    this.syncPrevStatus(item, beforeValue);

    if (status === ItemStatusMap.DELETE) {
      const deleteHistory: UpdateHistoryChange = {
        type: 'update',
        rowId: item[ROW_FIELD.ID],
        fieldName: ROW_FIELD.CUD,
        beforeValue,
        afterValue: ItemStatusMap.DELETE,
        beforeStatus: beforeValue,
        afterStatus: ItemStatusMap.DELETE,
      };

      this.history.add(deleteHistory);
    }
  }

  /**
   * 삭제 표시 직전 상태를 행에 맞춘다. 삭제 표시가 되면 직전 상태를 보관하고, 풀리면 지운다.
   * Undo 이력과 따로 보관하므로 이력이 비워진 뒤에도 restoreItems 로 되돌릴 수 있다.
   *
   * @param item row item
   * @param prevStatus 삭제 표시 직전 상태
   */
  private syncPrevStatus(item: any, prevStatus: ItemStatus): void {
    if (item[ROW_FIELD.CUD] === ItemStatusMap.DELETE) {
      item[ROW_FIELD.PREV_STATUS] = prevStatus;
    } else if (item[ROW_FIELD.PREV_STATUS] !== undefined) {
      delete item[ROW_FIELD.PREV_STATUS];
    }
  }

  /**
   * soft 모드에서도 실제로 제거할 행 ID를 고른다.
   * softDeleteNewRows 옵션이 false 일 때 저장한 적 없는 추가 행(상태 C)이 대상이다.
   *
   * @param ids 삭제할 행 ID 배열
   * @returns 실제로 제거할 행 ID 배열
   */
  protected getUnsavedNewRowIds(ids: RowId[]): RowId[] {
    if (this.opts.softDeleteNewRows !== false) return [];

    return [...new Set(ids)].filter(
      (id) => this.createdRowIds.has(id) && this.getRowItem(id)?.[ROW_FIELD.CUD] === ItemStatusMap.CREATE,
    );
  }

  /**
   * 행 상태를 반환한다.
   *
   * @param rowId 행 ID
   * @returns 행 상태(C 추가, U 수정, D 삭제 표시, R 변경 없음). 없는 행이면 undefined
   */
  public getItemStatus(rowId: RowId): ItemStatus | undefined {
    return this.getRowItem(rowId)?.[ROW_FIELD.CUD];
  }

  /**
   * 삭제 표시(D)를 풀어 삭제 표시 직전 상태로 되돌린다.
   *
   * 삭제 표시가 아닌 행은 건너뛴다. 없는 ID가 있으면 변경 전에 오류로 거부한다.
   * 한 번의 호출을 하나의 Undo/Redo 단위로 기록한다.
   *
   * @param ids 삭제 표시를 풀 행 ID 배열
   * @returns 실제로 풀린 행 ID 배열
   */
  public restoreItems(ids: RowId[]): RowId[] {
    if (!ids || ids.length === 0) return [];

    // 변경 전에 전체 ID를 검증하여 잘못된 ID로 인한 부분 변경을 막는다.
    const items = [...new Set(ids)].map((id) => {
      const item = this.getRowItem(id);
      if (!item) throw new Error(`Row not found: ${id}`);
      return item;
    });
    const changed = items.filter((item) => item[ROW_FIELD.CUD] === ItemStatusMap.DELETE);
    if (changed.length === 0) return [];

    const ownsHistory = !this.history.isRecording();
    if (ownsHistory) this.beginHistory();

    for (const item of changed) {
      const rowId = item[ROW_FIELD.ID];
      const status: ItemStatus =
        item[ROW_FIELD.PREV_STATUS] ?? (this.createdRowIds.has(rowId) ? ItemStatusMap.CREATE : ItemStatusMap.READ);

      this.setItemStatus(item, status);
      this.history.add({
        type: 'update',
        rowId,
        fieldName: ROW_FIELD.CUD,
        beforeValue: ItemStatusMap.DELETE,
        afterValue: status,
        beforeStatus: ItemStatusMap.DELETE,
        afterStatus: status,
      });
    }
    if (ownsHistory) this.commitHistory();

    return changed.map((item) => item[ROW_FIELD.ID]);
  }

  public removeSoftItem(ids: RowId[]): RowId[] {
    // 변경 전에 전체 ID를 검증하여 잘못된 ID로 인한 부분 변경을 막는다.
    const items = [...new Set(ids)].map((id) => {
      const item = this.getRowItem(id);
      if (!item) throw new Error(`Row not found: ${id}`);
      return item;
    });
    const changed = items.filter((item) => item[ROW_FIELD.CUD] !== ItemStatusMap.DELETE);
    const ownsHistory = !this.history.isRecording();
    if (ownsHistory) this.beginHistory();

    try {
      for (const item of changed) {
        this.setItemStatus(item, ItemStatusMap.DELETE);
      }
      if (ownsHistory) this.commitHistory();
    } catch (error) {
      if (ownsHistory) this.rollbackHistory();

      throw error;
    }
    return changed.map((item) => item[ROW_FIELD.ID]);
  }

  /**
   * 변경된 아이템 얻기
   *
   * @returns 변경된 row items
   */
  public getChangedItems() {
    const originalItems = this.originalViewItems;
    const results = [];

    for (const viewItem of originalItems) {
      const item = this.getRowItem(viewItem.id);
      if (item[ROW_FIELD.CUD] === ItemStatusMap.READ) {
        continue;
      }

      results.push(this.filterRowItem(item, false));
    }

    return results;
  }

  /**
   * 저장되지 않은 변경(C/U/D)이 있는지 확인한다.
   */
  public hasChanges(): boolean {
    for (const viewItem of this.originalViewItems) {
      const item = this.getRowItem(viewItem.id);
      if (item && !viewItem.groupRowType && item[ROW_FIELD.CUD] !== ItemStatusMap.READ) return true;
    }
    return false;
  }

  /**
   * 서버 저장용 변경 행 스냅샷을 만든다. 원본 순서(트리는 부모 → 자식)를 유지한다.
   */
  public getChangeSnapshot(): ChangeSnapshotEntry[] {
    const results: ChangeSnapshotEntry[] = [];

    for (const viewItem of this.originalViewItems) {
      const item = this.getRowItem(viewItem.id);
      if (!item || viewItem.groupRowType || item[ROW_FIELD.CUD] === ItemStatusMap.READ) continue;

      const entry = this.createSnapshotEntry(viewItem.id, item);
      // 저장 대상에서는 신규 행을 삭제한 경우만 로컬 전용이다.
      entry.localOnly = entry.localOnly && entry.status === ItemStatusMap.DELETE;
      results.push(entry);
    }

    return results;
  }

  /**
   * 변경된 행을 추가·수정·삭제로 나누어 반환한다.
   *
   * dataSource.save 가 서버로 보내는 분류와 같은 기준이다. 행 데이터에는 내부 관리 필드와 상태값이 없고,
   * 저장한 적 없는 추가 행을 삭제 표시한 경우는 보낼 것이 없으므로 제외한다.
   * 삭제는 부모보다 자식이 먼저 오도록 역순으로 담는다.
   */
  public getChanges(): { created: Record<string, any>[]; updated: Record<string, any>[]; deleted: Record<string, any>[] } {
    return toChangeSet(this.getChangeSnapshot().filter((entry) => !entry.localOnly));
  }

  /**
   * 지정한 행의 스냅샷을 만든다. 상태와 무관하게 포함하며 그룹 가상 행과 없는 ID는 제외한다.
   */
  public getRowSnapshots(ids: RowId[]): ChangeSnapshotEntry[] {
    const dataIds = new Set(
      this.originalViewItems.filter((viewItem) => !viewItem.groupRowType).map((viewItem) => viewItem.id),
    );
    const results: ChangeSnapshotEntry[] = [];

    for (const id of ids) {
      const item = dataIds.has(id) ? this.getRowItem(id) : undefined;
      if (item) results.push(this.createSnapshotEntry(id, item));
    }

    return results;
  }

  private createSnapshotEntry(rowId: RowId, item: any): ChangeSnapshotEntry {
    return {
      rowId,
      status: item[ROW_FIELD.CUD] as ItemStatus,
      data: this.getSnapshotData(item),
      key: item[this.rowIdField],
      localOnly: this.createdRowIds.has(rowId),
    };
  }

  /** 서버로 보낼 행 데이터. 내부 관리 필드와 행 상태(_$CUD)는 제외한다. */
  private getSnapshotData(item: Record<string, any>): Record<string, any> {
    const data = this.filterRowItem(item, false);
    delete data[ROW_FIELD.CUD];
    return data;
  }

  /**
   * 서버 저장 결과를 반영한다.
   *
   * 스냅샷 이후 다시 편집된 행은 변경 상태를 유지하고, 그 외 행은 확정(READ)한다.
   * 삭제가 확정된 행은 제거한다. Undo/Redo 이력은 서버 상태와 맞지 않게 되므로 초기화한다.
   *
   * @param entries 저장 요청에 사용한 스냅샷
   * @param failedKeys 저장에 실패한 행의 ID 필드 값
   * @param idMap 신규 행의 요청 ID → 서버 ID
   * @returns 확정되어 제거된 행 ID 배열
   */
  public acceptChanges(
    entries: ChangeSnapshotEntry[],
    failedKeys: Set<RowId> = new Set(),
    idMap: Record<string, RowId> = {},
  ): RowId[] {
    const purgeIds: RowId[] = [];
    const idField = this.rowIdField;

    for (const entry of entries) {
      if (!entry.localOnly && failedKeys.has(entry.key)) continue;

      const item = this.getRowItem(entry.rowId);
      if (!item) continue;

      const current = this.getSnapshotData(item);
      const edited =
        item[ROW_FIELD.CUD] !== entry.status
        || Object.keys({ ...entry.data, ...current }).some((name) => !isSameValue(entry.data[name], current[name]));

      this.createdRowIds.delete(entry.rowId);

      // 저장 중 삭제 표시된 신규 행은 서버에 이미 존재하므로, 삭제 표시를 풀면 수정으로 취급한다.
      if (entry.status === ItemStatusMap.CREATE && item[ROW_FIELD.PREV_STATUS] === ItemStatusMap.CREATE) {
        item[ROW_FIELD.PREV_STATUS] = ItemStatusMap.MODIFY;
      }

      if (entry.status === ItemStatusMap.DELETE) {
        if (!edited) purgeIds.push(entry.rowId);
        continue;
      }

      if (!edited) {
        item[ROW_FIELD.CUD] = ItemStatusMap.READ;
      } else if (entry.status === ItemStatusMap.CREATE && item[ROW_FIELD.CUD] === ItemStatusMap.CREATE) {
        // 저장 중 추가 편집된 신규 행은 서버에 이미 존재하므로 이후부터는 수정으로 취급한다.
        item[ROW_FIELD.CUD] = ItemStatusMap.MODIFY;
      }

      const serverId = idMap[String(entry.key)];
      if (serverId !== undefined && idField !== ROW_FIELD.ID) {
        item[idField] = serverId;
      }
    }

    if (purgeIds.length > 0) this.purgeItems(purgeIds);
    this.history.clear();

    return purgeIds;
  }

  /**
   * 행을 삭제 모드·이력과 무관하게 제거한다. 서버 반영이 끝난 삭제에 사용하며 Undo/Redo 이력은 초기화한다.
   */
  public purgeItems(ids: RowId[]): RowId[] {
    const previousMode = this.opts.deleteMode;
    const previousSuspended = this.history.suspend();
    this.opts.deleteMode = 'hard';

    try {
      return this.removeItems(ids);
    } finally {
      this.opts.deleteMode = previousMode;
      this.history.resume(previousSuspended);
      this.history.clear();
    }
  }

  /**
   * 전체 체크 설정
   */
  public setAllCheck() {
    for (const viewItem of this.getViewItems()) {
      this.rowCheckSet.add(viewItem.id);
    }
  }

  /**
   * 체크된 아이템 초기화
   */
  public clearAllCheck() {
    this.rowCheckSet.clear();
  }

  /**
   *  체크된 아이템 설정
   @param id 체크 설정할 row id
   * @param checked 체크 여부
   */
  public setItemChecked(id: RowId, checked: boolean) {
    if (checked) {
      this.rowCheckSet.add(id);
    } else {
      this.rowCheckSet.delete(id);
    }
  }

  /**
   * 특정 아이템이 체크되어 있는지 여부 반환
   @param id 체크 여부를 확인할 row id
   * @returns 체크 여부
   */
  public isItemChecked(id: RowId): boolean {
    return this.rowCheckSet.has(id);
  }

  getCheckedCount(): number {
    return this.rowCheckSet.size;
  }

  /**
   * 데이터 세팅
   * @param items
   */
  public setItems(items: any[]) {
    this.history.clear();
    this.clearAllCheck();
    this.createdRowIds.clear();
    this.originalItems = items;
    this.searchDirty = true;
  }

  /**
   * 서버에서 받은 행을 목록 끝에 붙인다. 조회 데이터이므로 READ 상태로 추가하고 Undo 이력은 남기지 않는다.
   *
   * @returns 추가된 첫 행의 index. 추가할 행이 없으면 -1
   */
  public appendItems(items: any[]): number {
    const previousSuspended = this.history.suspend();
    try {
      return this.addItems(items, { position: 'after' }, ItemStatusMap.READ);
    } finally {
      this.history.resume(previousSuspended);
    }
  }

  public createItem(item: any, addOpts?: AddRowOptions) {
    return this.cfg.dataManager.addItems([item], addOpts, ItemStatusMap.CREATE);
  }

  /**
   * 화면에서 옮긴 행 순서를 원본 순서에도 반영한다. 이렇게 하지 않으면 이후 행 추가·삭제·검색 해제 등으로
   * 목록이 다시 만들어질 때 이동한 순서가 사라진다.
   *
   * 화면 순서가 곧 원본 순서인 경우에만 반영한다. 정렬·검색·페이징이 있으면(화면이 원본의 일부이거나 파생 순서)
   * 이동을 화면에만 적용해야 하므로 Tree·Group과 함께 false를 돌려준다.
   *
   * @param movedItems 이동 후 화면의 ViewItem 순서(원본 행 전체)
   * @returns 반영했으면 true(화면 목록도 새 순서로 갱신), 반영하지 않았으면 false
   */
  public applyMovedOrder(movedItems: ViewItem[]): boolean {
    const footer = this.opts.footer;
    const original = this.originalViewItems;

    if (
      this.type !== 'list'
      || this.sortOrders.length > 0
      || this.cfg.searchEnabled
      || (footer?.enabled && footer.paging?.enabled)
      || movedItems.length !== original.length
    ) {
      return false;
    }

    const byId = new Map(original.map((viewItem) => [viewItem.id, viewItem]));
    const next: ViewItem[] = [];
    for (const moved of movedItems) {
      const viewItem = byId.get(moved.id);
      if (!viewItem) return false;
      next.push(viewItem);
    }
    if (new Set(next).size !== next.length) return false;

    next.forEach((viewItem, index) => {
      viewItem.sortOrder = index;
    });
    this.setOriginalViewItems(next);
    this.searchDirty = true;
    this.applyViewItems(next.slice());

    return true;
  }

  /** 사용자 정렬이 적용된 상태인지 여부 */
  protected isSortApplied(): boolean {
    return this.sortOrders.length > 0;
  }

  protected getSortBaseItems() {
    return this.sortBaseItems;
  }

  protected setSortBaseItems(items: any[]) {
    this.sortBaseItems = items;
  }

  dataSort(sortOrders: FieldSortInfo[], sortOpts: SortOption) {
    const sortArr = Array.from(sortOrders);

    sortArr.forEach((item) => {
      if (item.field.getValue) {
        item.isValue = true;
      }
    });

    // 정렬은 입력 배열을 제자리에서 바꾸므로 원래 순서인지는 정렬 전에 확인한다.
    const isOriginalInput = this.isOriginalOrder(this.getPagingViewItems());
    const cached = this.reuseFullSort(sortArr, sortOpts);
    const sortData = cached ?? this.getSortData(sortArr, sortOpts);

    this.sortOrders = sortOrders;
    this.sortOpts = sortOpts;
    this.applyViewItems(sortData);

    if (!cached && isOriginalInput) this.cacheFullSort(sortArr, sortOpts, sortData);
  }

  private getSortSignature(sortInfos: FieldSortInfo[], sortOpts: SortOption): string {
    return JSON.stringify([sortInfos.map(({ name, ascOrder, isValue }) => [name, ascOrder, isValue]), sortOpts.nullsLast]);
  }

  /** 전체 행이 원래 순서로 정렬 입력이 되는 경우에만 캐시를 사용·저장한다. 검색·사용자 정렬 함수·페이징과는 함께 쓰지 않는다. */
  private isFullSortCacheable(sortOpts: SortOption, allowSearch = false): boolean {
    const footer = this.opts.footer;

    return (
      this.type === 'list'
      && !sortOpts.customSorting
      && (allowSearch || !this.cfg.searchEnabled)
      && !(footer?.enabled && footer.paging?.enabled)
    );
  }

  private isOriginalOrder(items: ViewItem[]): boolean {
    const original = this.originalViewItems;
    if (items.length !== original.length) return false;

    for (let i = 0; i < items.length; i++) {
      if (items[i] !== original[i]) return false;
    }

    return true;
  }

  private cacheFullSort(sortInfos: FieldSortInfo[], sortOpts: SortOption, sorted: ViewItem[]): void {
    if (!this.isFullSortCacheable(sortOpts) || sorted.length !== this.originalViewItems.length) {
      return;
    }

    const values = sorted.map((viewItem) => viewItem.sortValues);
    if (values.some((value) => !value)) return;

    this.fullSortCache = {
      signature: this.getSortSignature(sortInfos, sortOpts),
      items: sorted.slice(),
      values: values as unknown[][],
    };
  }

  /**
   * 정렬 입력이 전체 행(원래 순서)이고 행 구성과 정렬 기준 값이 정렬 당시와 같으면 이전 정렬 결과를 돌려준다.
   * 값을 다시 읽어 비교하므로 셀 수정·행 추가·삭제로 달라졌으면 캐시를 쓰지 않고 새로 정렬한다.
   */
  private reuseFullSort(sortInfos: FieldSortInfo[], sortOpts: SortOption): ViewItem[] | null {
    if (!this.fullSortCache || !this.isFullSortCacheable(sortOpts)) return null;
    if (!this.isOriginalOrder(this.getPagingViewItems())) return null;

    const cache = this.getValidFullSortCache(sortInfos, sortOpts);
    if (!cache) return null;

    // 사용자가 정렬 값을 다시 읽은 것과 같은 상태가 되도록 캐시한 값을 행에 되돌려 둔다.
    cache.items.forEach((viewItem, i) => {
      viewItem.sortValues = cache.values[i];
    });

    return cache.items.slice();
  }

  /**
   * 검색 결과처럼 전체 행의 일부(원래 순서)를 정렬할 때, 전체 정렬 캐시가 유효하면 캐시에서 해당 행만 골라 돌려준다.
   * 안정 정렬이므로 전체를 정렬한 뒤 고른 결과와 일부만 정렬한 결과는 같다.
   *
   * @param source 정렬할 행. 원래 순서여야 한다
   * @param sortInfos 정렬 기준
   * @param sortOpts 정렬 옵션
   * @returns 정렬된 행. 캐시를 쓸 수 없으면 null
   */
  protected reuseFullSortSubset(source: ViewItem[], sortInfos: FieldSortInfo[], sortOpts: SortOption): ViewItem[] | null {
    if (!this.fullSortCache || !this.isFullSortCacheable(sortOpts, true)) return null;

    // 같은 값의 순서가 원래 순서를 따르도록, 입력이 원래 순서일 때만 쓴다.
    for (let i = 1; i < source.length; i++) {
      if (source[i - 1].sortOrder >= source[i].sortOrder) return null;
    }

    const cache = this.getValidFullSortCache(sortInfos, sortOpts);
    if (!cache) return null;

    const members = new Set(source);
    const result: ViewItem[] = [];
    cache.items.forEach((viewItem, i) => {
      if (!members.has(viewItem)) return;
      viewItem.sortValues = cache.values[i];
      result.push(viewItem);
    });

    return result.length === source.length ? result : null;
  }

  /** 정렬 기준이 같고 행 구성과 정렬 기준 값이 정렬 당시와 같을 때만 캐시를 돌려준다. */
  private getValidFullSortCache(sortInfos: FieldSortInfo[], sortOpts: SortOption) {
    const cache = this.fullSortCache;
    if (!cache) return null;
    if (cache.signature !== this.getSortSignature(sortInfos, sortOpts)) return null;
    if (cache.items.length !== this.originalViewItems.length) return null;

    const members = new Set(this.originalViewItems);
    for (let i = 0; i < cache.items.length; i++) {
      const viewItem = cache.items[i];
      if (!members.has(viewItem)) return null;

      const before = cache.values[i];
      const now = getSortValues(this, viewItem, sortInfos);
      for (let k = 0; k < now.length; k++) {
        if (!isSameValue(before[k], now[k])) return null;
      }
    }

    return cache;
  }

  /**
   * 정렬이 켜져 있을 때 소량의 행 추가와 삭제를 전체 재정렬 없이 반영한다.
   *
   * 정렬된 목록에서 삭제는 순서가 유지되고, 추가는 이진 탐색으로 자리를 찾는다. 같은 값은 원래 순서(sortOrder)를 따르므로
   * 전체를 다시 정렬한 결과와 같다. 검색·페이징·사용자 정렬 함수·Tree·Group이거나 추가 행이 많으면 반영하지 않고 false를 돌려준다.
   * 호출 전에 원본 목록(originalViewItems)이 이미 갱신되어 있어야 한다.
   *
   * @param added 새로 추가된 ViewItem
   * @param removedIds 삭제된 행 ID
   * @returns 반영했으면 true, 전체 재정렬이 필요하면 false
   */
  protected applyIncrementalMutation(added: ViewItem[], removedIds?: Set<RowId>): boolean {
    const orders = this.sortOrders;
    const sortOpts = this.sortOpts;
    const footer = this.opts.footer;

    if (
      this.type !== 'list'
      || orders.length === 0
      || !sortOpts
      || sortOpts.customSorting
      || this.cfg.searchEnabled
      || (footer?.enabled && footer.paging?.enabled)
      || added.length > INCREMENTAL_ADD_LIMIT
    ) {
      return false;
    }

    const current = this.getPagingViewItems();
    const next = removedIds && removedIds.size > 0 ? current.filter((viewItem) => !removedIds.has(viewItem.id)) : current.slice();
    const nullsLast = sortOpts.nullsLast === true;

    const compare = (a: ViewItem, b: ViewItem): number => {
      for (let i = 0; i < orders.length; i++) {
        const result = compareCachedValue(a.sortValues![i], b.sortValues![i], orders[i].ascOrder ?? true, nullsLast);
        if (result !== 0) return result;
      }

      return a.sortOrder - b.sortOrder;
    };

    for (const viewItem of added) {
      viewItem.sortValues = getSortValues(this, viewItem, orders);

      let low = 0;
      let high = next.length;
      while (low < high) {
        const mid = (low + high) >>> 1;
        const probe = next[mid];
        if (!probe.sortValues) return false;

        if (compare(probe, viewItem) > 0) high = mid;
        else low = mid + 1;
      }

      next.splice(low, 0, viewItem);
    }

    // 정렬 결과가 원본과 행 수가 맞지 않으면(예상 밖의 상태) 안전하게 전체 재정렬로 처리한다.
    if (next.length !== this.originalViewItems.length) return false;

    this.searchDirty = true;
    this.applyViewItems(next);
    // 증분으로 맞춘 결과도 전체를 정렬한 결과와 같으므로 검색을 해제할 때 재사용할 수 있게 갱신한다.
    this.cacheFullSort(orders, sortOpts, next);

    return true;
  }

  /** 사용자 정렬 결과를 원래 ViewItem에 연결하여 트리·그룹 메타데이터를 보존한다. */
  protected sortItems(source: ViewItem[], sortOrders: FieldSortInfo[], sortOpts: SortOption): ViewItem[] {
    if (sortOpts.customSorting) {
      const rows = source.map((viewItem) => this.filterRowItem(this.getRowItem(viewItem.id), true));
      const sorted = sortOpts.customSorting(rows, sortOrders, sortOpts);
      const byId = new Map(source.map((item) => [item.id, item]));
      const seen = new Set<RowId>();
      if (!Array.isArray(sorted) || sorted.length !== source.length) {
        throw new Error('customSorting must return every input row exactly once');
      }
      const viewItems = sorted.map((item) => {
        const id = (item as Record<string, any>)?.[ROW_FIELD.ID] ?? item?.id;
        const viewItem = byId.get(id);
        if (!viewItem || seen.has(id)) throw new Error('customSorting returned an unknown or duplicate row ID');
        seen.add(id);
        return viewItem;
      });
      return viewItems;
    }
    return multiSort(source, this, sortOrders, sortOpts.nullsLast);
  }

  abstract getSortData(sortOrders: FieldSortInfo[], options: SortOption): ViewItem[];

  protected filterInputItems(items: any[], append = false, childrenField?: string, treeIdField?: string): any[] {
    // 목록형은 행 맵의 키가 곧 행 ID이므로 기존 행 전체를 훑지 않고 맵으로 중복을 확인한다.
    if (append && !treeIdField) {
      const rowMap = this.rowMap;
      return filterInputRows(
        items,
        [this.rowIdField],
        { hasId: (id) => rowMap.has(id), hasRow: (item) => rowMap.get(item[ROW_FIELD.ID]) === item },
        childrenField,
      );
    }

    return filterInputRows(
      items,
      [...new Set([this.rowIdField, ...(treeIdField ? [treeIdField] : [])])],
      append ? this.rowMap.values() : [],
      childrenField,
    );
  }

  protected initializeRowItem(item: any, depth = 0, status = ItemStatusMap.READ): any {
    const rowIdField = this.rowIdField;
    const rowId = item[rowIdField] ?? this.generateUUID();

    if (!item[rowIdField]) {
      item[rowIdField] = rowId;
    }

    if (this.rowIdField !== ROW_FIELD.ID) {
      item[ROW_FIELD.ID] = rowId;
    }

    item[ROW_FIELD.DEPTH] = depth;
    item[ROW_FIELD.CUD] = status;
    if (item[ROW_FIELD.PREV_STATUS] !== undefined) delete item[ROW_FIELD.PREV_STATUS];
    item[ROW_FIELD.HEIGHT] = this.rowHeight;

    if (status === ItemStatusMap.CREATE) {
      this.createdRowIds.add(rowId);
    }

    return item;
  }

  public getViewItemIndex(id: RowId): number {
    const viewItems = this.viewItems;

    for (let idx = 0; idx < viewItems.length; idx++) {
      if (viewItems[idx].id === id) return idx;
    }

    return -1;
  }

  /**
   * grid view에 보여지는 item의 id 배열 반환
   * @returns
   */
  public getViewItems() {
    return this.viewItems;
  }

  /** 페이징 전의 현재 검색·정렬 대상이다. */
  public getPagingViewItems(): ViewItem[] {
    return this.getViewItems();
  }

  protected applyViewItems(items: ViewItem[]): void {
    this.setViewItems(items);
  }

  protected getUnfilteredViewItems(): ViewItem[] {
    return this.getOriginalViewItems().slice();
  }

  /** 데이터 변경 후 현재 검색·정렬·페이징을 다시 적용한다. */
  protected refreshViewAfterMutation(): void {
    this.searchDirty = true;
    if (this.cfg.searchEnabled && this.beforeSearchMode && (this.beforeKeyword || this.beforeSearchMode.rowFilter)) {
      this.search(this.beforeKeyword, { ...this.beforeSearchMode });
    } else {
      this.applyViewItems(this.getUnfilteredViewItems());
      if (this.sortOrders.length > 0) this.dataSort(this.sortOrders, this.sortOpts);
    }
  }

  /**
   *  grid view에 보여지는 item의 id 배열 설정
   @param ids 화면에 보여질 ViewItem 배열
   */
  public setViewItems(ids: ViewItem[]) {
    const viewItemIds = ids;
    this.viewItems = viewItemIds;

    const dataInfo = this.cfg.dataInfo;

    dataInfo.rowLength = viewItemIds.length;
    dataInfo.lastRow = dataInfo.rowLength > 0 ? dataInfo.rowLength - 1 : 0;

    if (this.beforeDataRowLength !== -1 && this.beforeDataRowLength !== dataInfo.rowLength) {
      this.gridMain.selectionInfo.initSelection();
      this.gridMain.calcBody();
      this.gridMain.refreshBody(false, 'setViewItems');
    }

    this.beforeDataRowLength = dataInfo.rowLength;
    this.gridMain.getSummary()?.drawData();
  }

  public convertViewItemsToRowItems() {
    const results = [];

    for (const viewItem of this.getViewItems()) {
      const item = this.getRowItem(viewItem.id);
      results.push(item);
    }

    return results;
  }

  public getRowItem(rowId: RowId): any {
    return this.rowMap.get(rowId);
  }

  protected deleteRowItem(rowId: RowId): void {
    this.rowMap.delete(rowId);
    this.createdRowIds.delete(rowId);
    this.rowCheckSet.delete(rowId);
    this.searchMap.delete(rowId);
    this.matchOffsetMap.delete(rowId);
  }

  public getAllRowItems(rowIdInclude = false) {
    const viewItems = this.getViewItems();
    const results = new Array(viewItems.length);

    for (let i = 0; i < viewItems.length; i++) {
      const item = this.getRowItem(viewItems[i].id);
      results[i] = this.filterRowItem(item, rowIdInclude);
    }

    return results;
  }

  /** 검색·페이징·트리 펼침 상태와 무관한 전체 원본 행의 얕은 복사본이다. */
  public getSourceRowItems(): Record<string, any>[] {
    return this.getOriginalViewItems()
      .filter((item) => !item.groupRowType)
      .map((item) => this.filterRowItem(this.getRowItem(item.id), false));
  }

  /**
   * 행 데이터에서 Grid 내부 관리용 필드를 제외하고 반환
   *
   *
   * @param item item
   * @param rowIdInclude 행 ID 포함 여부
   * @returns 내부 관리용 필드가 제외된 행 데이터
   */
  private filterRowItem(item: Record<string, any>, rowIdInclude: boolean) {
    const filteredItem: Record<string, any> = {};

    for (const key in item) {
      if (key.indexOf(ROW_KEY_PREFIX) === 0) {
        if (rowIdInclude && key === ROW_FIELD.ID) {
          filteredItem[key] = item[key];
        }
        continue;
      }

      filteredItem[key] = item[key];
    }

    return filteredItem;
  }

  public getDataType() {
    return this.type;
  }

  /**
   * row 추가
   * @param addOpts add options
   */
  public abstract addItems(items: any[], addOpts?: AddRowOptions, status?: ItemStatus): number;

  /**
   * row 삭제
   * @param ids 삭제할 row id 배열
   * @returns 삭제된 row id 배열
   */
  public abstract removeItems(ids: RowId[]): RowId[];

  protected abstract getRowIndexById(rowId: RowId): number;

  /**
   * 지정한 row id의 행을 선택
   * @param rowId 선택할 row id
   * @param opts 포커스 이동, 스크롤 여부 등의 행 선택 옵션
   */
  public selectRowById(rowId: RowId, opts: RowSelectOptions) {
    const index = this.getRowIndexById(rowId);

    if (index > -1) {
      let col = 1;
      if (opts?.fieldName) {
        const fieldInfo = this.cfg.allFieldMap.get(opts?.fieldName);
        if (fieldInfo?.$colSeq) col = fieldInfo?.$colSeq;
      } else {
        col = this.cfg.dataInfo.startCol;
      }

      this.gridMain.selectionInfo.setSelectionRangeInfo(
        {
          range: {
            type: 'cell',
            startIdx: index,
            endIdx: index,
            startCol: col,
            endCol: col,
          } as SelectionRange,
          isSelect: true,
          startCell: { startIdx: index, startCol: col },
        } as Selection,
        true,
        true,
      );

      if (opts?.scrollIntoView !== false) {
        this.gridMain.getScroll().moveVerticalScroll({ rowIdx: index, drawFlag: true });
      }
    }
  }

  /**
   * row 확장 (트리 구조에서 자식 노드 보이기)
   * @param id 확장할 row id
   */
  public abstract expandRow(id: RowId): void;

  /**
   * 원본 데이터 얻기
   * @returns
   */
  public getOriginalItems() {
    return this.originalItems;
  }

  public setOriginalViewItems(items: ViewItem[]) {
    this.originalViewItems = items;
  }

  /**
   * 현재 데이터 얻기
   * @returns
   */
  public getOriginalViewItems() {
    return this.originalViewItems;
  }

  protected clearRowMap() {
    this.rowMap.clear();
  }

  /**
   *clear search match map
   */
  protected clearSearchMap() {
    this.searchMap.clear();
  }

  protected addSearchMapItem(id: RowId, viewItem: ViewItem) {
    this.searchMap.set(id, viewItem);
  }

  public getSearchMapItem(rowId: RowId): ViewItem | undefined {
    return this.searchMap.get(rowId);
  }

  public hasSearchMapItem(rowId: RowId): boolean {
    return this.searchMap.has(rowId);
  }

  public getSearchMapItemLength(): number {
    return this.searchMap.size;
  }

  protected setRowItem(rowId: RowId, item: any) {
    this.rowMap.set(rowId, item);
  }

  // ============================================================
  // History
  // ============================================================

  protected getHistoryManager(): HistoryManager {
    return this.history;
  }

  public beginHistory(): void {
    this.history.begin(this.createHistorySelection());
  }

  public commitHistory(): void {
    this.history.commit(this.createHistorySelection());
  }

  public rollbackHistory(): void {
    this.history.rollback();
  }

  public canUndo(): boolean {
    return this.history.canUndo();
  }

  public canRedo(): boolean {
    return this.history.canRedo();
  }

  public clearHistory(): void {
    this.history.clear();
  }

  /**
   * 현재 View Selection을 History에서 사용하는 형태로 변환합니다.
   *
   * row index는 저장하지 않고 rowId를 저장합니다.
   */
  private createHistorySelection(): HistorySelection | undefined {
    const selection = this.cfg.selection;

    if (!selection?.range) {
      return undefined;
    }

    const range = selection.range;
    const startIdx = range.startIdx;
    const endIdx = range.endIdx;

    if (startIdx < 0 || endIdx < 0 || startIdx >= this.viewItems.length || endIdx >= this.viewItems.length) {
      return undefined;
    }

    const startRowId = this.viewItems[startIdx]?.id;
    const endRowId = this.viewItems[endIdx]?.id;

    if (startRowId === undefined || startRowId === null || endRowId === undefined || endRowId === null) {
      return undefined;
    }

    return {
      startRowId,
      endRowId,
      startCol: range.startCol,
      endCol: range.endCol,
    };
  }

  /**
   * 실제로 변경된 row와 field를 기준으로 Selection을 만듭니다.
   * 일반 셀 수정의 History Selection에 사용합니다.
   */
  private createHistorySelectionByChange(rowId: RowId, field: FieldItem): HistorySelection | undefined {
    const rowIndex = this.getViewItemIndex(rowId);
    const colSeq = field.$colSeq;

    if (rowIndex < 0 || colSeq === undefined || colSeq === null) {
      return undefined;
    }

    return {
      startRowId: rowId,
      endRowId: rowId,
      startCol: colSeq,
      endCol: colSeq,
    };
  }

  /**
   * History Entry 최대 보관 개수를 설정합니다.
   *
   * 예: 100으로 설정하면 가장 최근 100개의 Undo 단위만 보관합니다.
   * 0으로 설정하면 새로운 History를 저장하지 않습니다.
   */
  public setHistoryMaxCount(maxCount: number): void {
    this.history.setMaxCount(maxCount);
  }

  /**
   * 현재 History Entry 최대 보관 개수를 반환합니다.
   */
  public getHistoryMaxCount(): number {
    return this.history.getMaxCount();
  }

  /**
   * 현재 Undo History 개수를 반환합니다.
   */
  public getUndoHistoryCount(): number {
    return this.history.getUndoCount();
  }

  /**
   * 현재 Redo History 개수를 반환합니다.
   */
  public getRedoHistoryCount(): number {
    return this.history.getRedoCount();
  }

  public undo(): boolean {
    const entry = this.history.undo();

    if (!entry) {
      return false;
    }

    const previousSuspended = this.history.suspend();

    try {
      for (let i = entry.changes.length - 1; i >= 0; i--) {
        this.applyHistoryChange(entry.changes[i], true);
      }
    } finally {
      this.history.resume(previousSuspended);
    }

    this.refreshAfterHistory(entry, true);
    this.restoreHistorySelection(entry.beforeSelection);
    return true;
  }

  public redo(): boolean {
    const entry = this.history.redo();

    if (!entry) {
      return false;
    }

    const previousSuspended = this.history.suspend();

    try {
      for (let i = 0; i < entry.changes.length; i++) {
        this.applyHistoryChange(entry.changes[i], false);
      }
    } finally {
      this.history.resume(previousSuspended);
    }

    this.refreshAfterHistory(entry, false);
    this.restoreHistorySelection(entry.afterSelection);
    return true;
  }

  /**
   * History에 저장된 Selection을 현재 View 기준으로 복원합니다.
   * rowId로 현재 index를 다시 계산하기 때문에 정렬/검색/필터로
   * row 위치가 변경되어도 동일한 row를 선택할 수 있습니다.
   */
  private restoreHistorySelection(selection?: HistorySelection): void {
    if (!selection) {
      return;
    }

    const startIdx = this.getViewItemIndex(selection.startRowId);
    const endIdx = this.getViewItemIndex(selection.endRowId);

    if (startIdx < 0 || endIdx < 0) {
      return;
    }

    this.gridMain.selectionInfo.setSelectionRangeInfo(
      {
        range: {
          type: 'cell',
          startIdx,
          endIdx,
          startCol: selection.startCol,
          endCol: selection.endCol,
        } as SelectionRange,
        isSelect: true,
        startCell: {
          startIdx,
          startCol: selection.startCol,
        },
      } as Selection,
      true,
      true,
    );
  }

  protected applyHistoryChange(change: HistoryChange, undo: boolean): void {
    switch (change.type) {
      case 'update':
        this.applyUpdateHistory(change, undo);
        break;

      case 'add':
        this.applyAddHistory(change, undo);
        break;

      case 'remove':
        this.applyRemoveHistory(change, undo);
        break;
    }
  }

  private applyUpdateHistory(change: UpdateHistoryChange, undo: boolean): void {
    const item = this.getRowItem(change.rowId);

    if (!item) {
      return;
    }

    item[change.fieldName] = undo ? change.beforeValue : change.afterValue;
    item[ROW_FIELD.CUD] = undo ? change.beforeStatus : change.afterStatus;

    // 삭제 표시·해제 이력이면 보관한 직전 상태도 함께 맞춘다.
    if (change.fieldName === ROW_FIELD.CUD) {
      this.syncPrevStatus(item, undo ? change.afterValue : change.beforeValue);
    }
  }

  /**
   * 신규 row History 적용
   *
   * add의 의미:
   * - undo : row 제거
   * - redo : row 복원
   *
   * 신규 행의 Redo 위치는 View 동기화 단계에서 정합니다.
   */
  protected applyAddHistory(change: AddHistoryChange, undo: boolean): void {
    if (undo) {
      this.deleteRowItem(change.rowId);
      this.removeViewItemById(change.rowId);
      return;
    }

    this.rowMap.set(change.rowId, change.item);
    if (change.localOnly) this.createdRowIds.add(change.rowId);
  }

  protected addHistory(rowId: RowId, item: any, viewItem?: ViewItem, index?: number): void {
    this.history.add({
      type: 'add',
      rowId,
      item,
      viewItem: viewItem ? { ...viewItem } : undefined,
      index,
      localOnly: this.createdRowIds.has(rowId),
    });
  }

  protected removeHistory(rowId: RowId, viewItem: ViewItem, index: number): void {
    this.history.add({
      type: 'remove',
      rowId,
      item: this.getRowItem(rowId),
      viewItem: { ...viewItem },
      index,
      checked: this.isItemChecked(rowId),
      localOnly: this.createdRowIds.has(rowId),
    });
  }

  /**
   * 삭제된 row History 적용
   *
   * remove의 의미:
   * - undo : row 복원
   * - redo : row 제거
   *
   * 삭제 이력에 저장된 위치는 View 동기화 단계에서 복원합니다.
   */
  protected applyRemoveHistory(change: RemoveHistoryChange, undo: boolean): void {
    if (undo) {
      this.rowMap.set(change.rowId, change.item);
      if (change.checked) this.rowCheckSet.add(change.rowId);
      if (change.localOnly) this.createdRowIds.add(change.rowId);
      return;
    }

    this.deleteRowItem(change.rowId);
    this.removeViewItemById(change.rowId);
  }

  /**
   * View에서 특정 row를 제거합니다.
   */
  private removeViewItemById(rowId: RowId): void {
    const index = this.getViewItemIndex(rowId);

    if (index < 0) {
      return;
    }

    this.viewItems.splice(index, 1);
  }

  /**
   * History 적용이 끝난 후 현재 View를 갱신합니다.
   *
   * History는 데이터 변경만 관리하고 View의 index는 관리하지 않습니다.
   * 현재 정렬 상태라면 현재 데이터 기준으로 다시 정렬합니다.
   */
  protected refreshAfterHistory(entry: HistoryEntry, undo: boolean): void {
    this.syncHistoryViewItems(entry, undo);
    this.refreshViewAfterMutation();

    const cfg = this.cfg;
    const moveRowIdx = this.getViewItemIndex(entry.changes[0].rowId);

    const isMoveScroll = moveRowIdx >= 0 && getScrollDirectionCode(cfg, cfg.scroll, moveRowIdx, -1) > 0;

    // this.gridMain.calcBody();
    this.gridMain.refreshBody(!isMoveScroll, 'history');

    if (isMoveScroll) {
      this.gridMain.getScroll().moveVerticalScroll({ rowIdx: this.getViewItemIndex(entry.changes[0].rowId) });
    }
    this.gridMain.getSummary()?.drawData();
  }

  /**
   * 삭제 행은 변경 당시의 위치에 복원하고, 추가 행의 Redo는 마지막에 배치합니다.
   * 이후 현재 검색·정렬·페이징을 다시 적용합니다.
   */
  protected syncHistoryViewItems(entry: HistoryEntry, undo: boolean): void {
    const changes = undo ? entry.changes.slice().reverse() : entry.changes;
    for (const change of changes) {
      if (change.type === 'update') {
        continue;
      }

      const shouldExist = change.type === 'add' ? !undo : undo;
      for (const items of new Set([this.originalViewItems, this.viewItems])) {
        const viewIndex = items.findIndex((item) => item.id === change.rowId);
        if (shouldExist) {
          if (viewIndex === -1) {
            const viewItem = change.type === 'remove' ? change.viewItem : undefined;
            const index = change.type === 'remove' ? change.index ?? items.length : items.length;
            items.splice(index, 0, viewItem ?? { id: change.rowId, sortOrder: index });
          }
        } else if (viewIndex > -1) {
          items.splice(viewIndex, 1);
        }
      }
    }
    this.originalViewItems.forEach((item, index) => {
      item.sortOrder = index;
    });
  }

  public search(keyword: string, options: SearchMode) {
    const keys: (keyof SearchMode)[] = [
      'matchCase',
      'matchWholeWord',
      'useRegex',
      'searchFields',
      'hideNonMatched',
      'matchWholeRegex',
      'rowFilter',
    ];

    let isSameSearchOpts = this.beforeKeyword === keyword;

    if (this.beforeSearchMode) {
      for (const key of keys) {
        if (key === 'searchFields') {
          // 'name' 과 ['name'] 은 같은 조건이므로 양쪽을 배열로 맞춘 뒤 비교한다
          const toFieldList = (fields?: SearchMode['searchFields']) => (fields === undefined || isArray(fields) ? fields : [fields]);
          const optsSearchFields = toFieldList(options.searchFields);
          const beforeOptsSearchFields = toFieldList(this.beforeSearchMode.searchFields);
          if (JSON.stringify(optsSearchFields) !== JSON.stringify(beforeOptsSearchFields)) {
            isSameSearchOpts = false;
            break;
          }
        } else {
          const before = this.beforeSearchMode[key];
          const after = options[key];
          const changed = before instanceof RegExp && after instanceof RegExp
            ? String(before) !== String(after)
            : before !== after;
          if (changed) {
            isSameSearchOpts = false;
            break;
          }
        }
      }
    } else {
      isSameSearchOpts = false;
    }

    let searchMatchInfo;

    let searchResult: SearchResult;
    let searchItems;
    let isNewSearch = false;

    if (!this.searchDirty && this.beforeKeyword === keyword && isSameSearchOpts) {
      searchMatchInfo = this.cfg.searchMatchInfo;
      searchItems = this.getViewItems();
    } else {
      isNewSearch = true;
      searchMatchInfo = this.clearSearchInfo();
      searchResult = this.getSearchData(keyword, options);
      searchMatchInfo.matchCount = searchResult.matchCount;
      searchItems = searchResult.items;
    }

    if (isNewSearch) {
      this.applyViewItems(searchItems);
    }

    // 정렬 처리
    if (this.sortOrders.length > 0) {
      const currentSortState = JSON.stringify(
        this.sortOrders.map(({ name, ascOrder, sortCell }) => ({
          name,
          ascOrder,
          sortCell,
        })),
      );

      if (isNewSearch || this.beforeSearchSortInfo !== currentSortState) {
        this.dataSort(this.sortOrders, this.sortOpts);
        this.beforeSearchSortInfo = currentSortState;
      }
    }

    this.beforeKeyword = keyword;
    this.beforeSearchMode = merge({}, options);
    this.searchDirty = false;

    if (searchMatchInfo.matchCount < 1) {
      this.setCurrentMatchInfo(0, {
        id: '',
        rowIndex: -1,
        cellIndex: -1,
      } as CURRENT_MATCH_INFO);
      return;
    }

    const matchInfo = this.getMatchInfo(searchMatchInfo, isNewSearch, options);

    const { rowIndex: matchRowIndex, cellIndex: itemIndex } = matchInfo;

    const { startIdx, insideViewRow, insideStartCol, insideEndCol } = this.cfg.scroll;

    if (startIdx + insideViewRow <= matchRowIndex || matchRowIndex < startIdx) {
      let moveScrollRowIdx = -1;
      if (matchRowIndex < insideViewRow) {
        moveScrollRowIdx = 0;
      } else {
        moveScrollRowIdx = matchRowIndex - (insideViewRow - Math.ceil(insideViewRow / 2));
      }

      if (moveScrollRowIdx > -1) {
        this.gridMain.getScroll().moveVerticalScroll({ rowIdx: moveScrollRowIdx, drawFlag: false });
      }
    }

    if (itemIndex > -1) {
      const matchedInfo = matchInfo.matchedFields[itemIndex];

      const matchFieldInfo = this.cfg.allFieldMap.get(matchedInfo.fieldName);

      if (matchFieldInfo) {
        const colSeq = matchFieldInfo.$colSeq;

        if (matchFieldInfo.$panel === 'center' && (colSeq < insideStartCol || insideEndCol < colSeq)) {
          this.gridMain.getScroll().moveHorizontalScroll({ colIdx: colSeq, drawFlag: false });
        }
      }
    }
  }

  clearSearchInfo() {
    this.clearSearchMap();
    const searchMatchInfo = {
      id: '',
      rowIndex: -1,
      currentMatchIndex: -1,
      cellIndex: -1,
      matchCount: 0,
    };

    this.cfg.searchMatchInfo = searchMatchInfo;

    return searchMatchInfo;
  }

  abstract getSearchData(keyword: string, options: SearchMode): SearchResult;

  abstract getMatchInfo(searchMatchInfo: SearchMatchInfo, isNew: boolean, options: SearchMode): CURRENT_MATCH_INFO;

  /**
   * 현재 검색 포커스 cell 정보
   *
   @param currentMatchIndex 현재 행 이전까지의 누적 match 수
   @param currentMatchInfo 현재 match 위치 정보
   * @returns
   */
  protected setCurrentMatchInfo(currentMatchIndex: number, currentMatchInfo: CURRENT_MATCH_INFO) {
    const searchMatchInfo = this.cfg.searchMatchInfo;

    searchMatchInfo.currentMatchIndex = currentMatchIndex + currentMatchInfo.cellIndex + 1;
    searchMatchInfo.id = currentMatchInfo.id;
    searchMatchInfo.cellIndex = currentMatchInfo.cellIndex;
    searchMatchInfo.rowIndex = currentMatchInfo.rowIndex;

    this.gridMain.getDataSearch().setMatchCountText();
  }

  getCurrentMatchIndex(matchRowId: RowId) {
    return this.matchOffsetMap.get(matchRowId) ?? 0;
  }

  /**
   * resolveCellIndex
   *
   * 현재 row 내부에서 next/prev 검색 시 이동할 cell index를 계산한다.
   *
   * - row 이동 로직은 포함하지 않는다.
   * - 오직 "같은 row 안에서 몇 번째 match로 이동할지"만 결정한다.
   * - 결과가 -1이면 해당 row에서는 더 이상 이동할 match가 없음을 의미한다.
   *   (호출자가 다음/이전 row로 이동 처리해야 함)
   */
  protected resolveCellIndex(
    isNext: boolean,
    sameRow: boolean,
    matchFieldLength: number,
    cellIdx: number,
    searchRowLength: number,
  ): number {
    if (!sameRow || cellIdx === -1) {
      return isNext ? 0 : matchFieldLength - 1;
    }

    const nextIndex = isNext ? cellIdx + 1 : cellIdx - 1;

    const outOfRange = isNext ? nextIndex >= matchFieldLength : nextIndex < 0;

    if (!outOfRange) {
      return nextIndex;
    }

    if (searchRowLength === 1) {
      return isNext ? 0 : matchFieldLength - 1;
    }

    return -1;
  }

  protected findMatch(
    isNext: boolean,
    checkMatchIndex: number,
    searchMatchInfo: SearchMatchInfo,
    searchResult: ViewItem[],
  ): CURRENT_MATCH_INFO {
    const resultLength = searchResult.length;
    const currentCellIdx = searchMatchInfo.cellIndex;

    const searchRowLength = this.getSearchMapItemLength();

    for (let i = 0; i < resultLength; i++) {
      const searchRowIdx = isNext
        ? (checkMatchIndex + i) % resultLength
        : (checkMatchIndex - i + resultLength) % resultLength;

      const item = searchResult[searchRowIdx];
      const matchFields = this.getSearchMapItem(item.id)?.matchedFields;

      if (!matchFields?.length) continue;

      const sameRow = searchRowIdx === checkMatchIndex;

      const cellIndex = this.resolveCellIndex(isNext, sameRow, matchFields.length, currentCellIdx, searchRowLength);

      if (cellIndex < 0) continue;

      return this.createMatchInfo(item.id, searchRowIdx, cellIndex, matchFields);
    }

    return this.createFallbackMatch(resultLength, isNext, searchMatchInfo);
  }

  abstract createMatchInfo(
    matchId: RowId,
    rowIndex: number,
    cellIndex: number,
    matchedFields: MatchedField[],
  ): CURRENT_MATCH_INFO;

  private createFallbackMatch(
    _resultLength: number,
    _isNext: boolean,
    _searchMatchInfo: SearchMatchInfo,
  ): CURRENT_MATCH_INFO {
    return {
      id: '',
      rowIndex: -1,
      cellIndex: -1,
      matchedFields: [],
    };
  }
}
