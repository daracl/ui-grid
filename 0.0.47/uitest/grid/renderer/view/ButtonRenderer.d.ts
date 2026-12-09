import { ColumnWidthMeasurement } from '../../util/ColumnWidthMeasurement.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
import { GridMain } from '../../view/GridMain.js';
import { CellInfo, Config } from '../../types/GridConfig.js';
import { FieldItem } from '../../types/GridField.js';
/**
 * button renderer
 * @class ButtonRenderer
 * @typedef {ButtonRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class ButtonRenderer extends ViewCellRenderer {
    constructor(field: FieldItem, gridMain: GridMain);
    measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number;
    render(cellInfo: CellInfo, element: HTMLElement): void;
    private renderContent;
    initEvent(contentElement: HTMLElement): void;
    alignStyle(): string;
    supportsEdit(): boolean;
}
