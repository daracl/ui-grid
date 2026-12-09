import { EditCellRenderer } from '../EditCellRenderer';
import { GridMain } from '../../view/GridMain.js';
import { CellInfo } from '../../types/GridConfig.js';
import { FieldItem } from '../../types/GridField.js';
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
