import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { ColumnWidthMeasurement } from '../../util/ColumnWidthMeasurement.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * link renderer
 *
 * @class LinkRenderer
 * @typedef {LinkRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class LinkRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number;
    render(cellInfo: CellInfo, element: HTMLElement): void;
    private renderContent;
    initEvent(contentElement: HTMLElement): void;
}
