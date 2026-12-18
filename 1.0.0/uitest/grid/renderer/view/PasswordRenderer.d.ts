import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * password renderer
 *
 * @typedef {PasswordRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class PasswordRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    alignStyle(): "dg-text-ac";
    supportsEdit(): boolean;
}
