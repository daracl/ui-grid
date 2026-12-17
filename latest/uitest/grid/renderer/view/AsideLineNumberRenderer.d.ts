import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * Aside LineNumber renderer
 *
 * @class AsideLineNumberRenderer
 * @typedef {AsideLineNumberRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class AsideLineNumberRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    alignStyle(): string;
}
