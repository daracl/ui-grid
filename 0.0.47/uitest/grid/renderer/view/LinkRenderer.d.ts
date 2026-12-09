import { ColumnWidthMeasurement } from '../../util/ColumnWidthMeasurement.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
import { GridMain } from '../../view/GridMain.js';
import { CellInfo, Config } from '../../types/GridConfig.js';
import { FieldItem } from '../../types/GridField.js';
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
