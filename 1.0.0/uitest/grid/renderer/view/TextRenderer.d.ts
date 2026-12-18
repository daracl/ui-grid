import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * text renderer
 *
 * @typedef {TextRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class TextRenderer extends ViewCellRenderer {
    private initializedElements;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    supportsEdit(): boolean;
    initEvent(contentElement: HTMLElement): void;
}
