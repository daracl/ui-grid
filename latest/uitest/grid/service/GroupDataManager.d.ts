import { RowId, ViewItem } from '../types/Common.js';
import { FieldItem } from '../types/GridField.js';
import { GridOptions, SortOption } from '../types/GridOptions.js';
import { FieldSortInfo } from '../types/Header.js';
import { GridMain } from '../view/GridMain.js';
import { ListDataManager } from './ListDataManager';
export declare class GroupDataManager extends ListDataManager {
    private readonly groupRows;
    private sourceViewItems;
    /** 그룹 행 id 충돌 검사용 원본 행 id 집합(소계 행마다 원본 전체를 훑지 않도록 setViewItems에서 한 번 만든다). */
    private sourceIds;
    private groupRowId;
    private historyBatchDepth;
    private groupingRefreshPending;
    constructor(opts: GridOptions, gridMain: GridMain);
    setViewItems(items: ViewItem[]): void;
    setChangeValue(rowItem: any, field: FieldItem, newValue: any, applyValue?: (rowItem: any, field: FieldItem, newValue: any) => boolean | void): boolean;
    beginHistory(): void;
    commitHistory(): void;
    rollbackHistory(): void;
    getSortData(sortOrders: FieldSortInfo[], sortOpts: SortOption): ViewItem[];
    getRowItem(rowId: RowId): any;
    getAllRowItems(rowIdInclude?: boolean): any[];
    convertViewItemsToRowItems(): any[];
    setAllCheck(): void;
    setItemChecked(id: RowId, checked: boolean): void;
    private createGroupRow;
    private sumRows;
    private refreshGroupingIfReady;
}
