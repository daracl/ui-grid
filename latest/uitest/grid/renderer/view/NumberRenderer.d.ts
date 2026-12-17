import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * number renderer
 *
 * @typedef {NumberRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class NumberRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    alignStyle(): string;
    supportsEdit(): boolean;
}
