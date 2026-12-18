import type { FieldItem } from '../../types/GridField.js';
import type { CellPositionInfo } from '../../types/GridConfig.js';
import type { SummaryItem } from '../../types/Summary.js';
import type { GridMain } from '../../view/GridMain.js';
import { SummaryRenderer } from '../SummaryRenderer';
/**
 * text renderer
 *
 * @typedef {SummaryTextRenderer}
 * @extends {SummaryRenderer}
 */
export declare class SummaryTextRenderer extends SummaryRenderer {
    constructor(field: FieldItem, gridMain: GridMain, summaryItem: SummaryItem);
    render(cellInfo: CellPositionInfo, element: HTMLElement): void;
}
