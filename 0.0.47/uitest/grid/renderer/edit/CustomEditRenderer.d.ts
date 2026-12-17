import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { EditCellRenderer } from '../EditCellRenderer.js';
/**
 * custom renderer
 *
 * @class CustomEditRenderer
 * @typedef {CustomEditRenderer}
 * @extends {EditCellRenderer}
 */
export declare class CustomEditRenderer extends EditCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    valid(_element: HTMLElement): any;
}
