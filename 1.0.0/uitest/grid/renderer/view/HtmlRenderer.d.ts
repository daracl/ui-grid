import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { ColumnWidthMeasurement } from '../../util/ColumnWidthMeasurement.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * html renderer
 *
 * @class HtmlRenderer
 * @typedef {HtmlRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class HtmlRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number;
    render(cellInfo: CellInfo, element: HTMLElement): void;
    private renderContent;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
