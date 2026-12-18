import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * hidden renderer
 *
 * @class HiddenRenderer
 * @typedef {HiddenRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class HiddenRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    render(_cellInfo: CellInfo, _element: HTMLElement): void;
}
