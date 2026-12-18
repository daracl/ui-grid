import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * bar renderer
 *
 * @class BarRenderer
 * @typedef {BarRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class BarRenderer extends ViewCellRenderer {
    private readonly min;
    private readonly max;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
