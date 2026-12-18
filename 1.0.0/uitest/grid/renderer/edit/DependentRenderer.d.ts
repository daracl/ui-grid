import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { EditCellRenderer } from '../EditCellRenderer';
/** 같은 행의 값으로 편집기를 선택한다. */
export declare class DependentRenderer extends EditCellRenderer {
    private readonly editors;
    private readonly fallback;
    private readonly factory;
    private active?;
    constructor(field: FieldItem, gridMain: GridMain);
    private select;
    render(cellInfo: CellInfo, element: HTMLElement): void;
    setValue(e: Event, item: any, value: any, refresh?: boolean): false | undefined;
    valid(value: any): boolean | import("../../types/ValidResult").ValidResult;
    destroy(): void;
}
