import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * rowDragHandle renderer
 *
 * @class AsideRowDragHandleRenderer
 * @typedef {AsideRowDragHandleRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class AsideRowDragHandleRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    alignStyle(): string;
    supportsEdit(): boolean;
}
