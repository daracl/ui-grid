import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * dropdown renderer
 *
 * @class DropdownRenderer
 * @typedef {DropdownRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class DropdownRenderer extends ViewCellRenderer {
    private readonly valueDelimiter;
    private listItems;
    private valueLabelMap;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    getLabel(value: string | string[]): string[];
    initEvent(contentElement: HTMLElement): void;
    /**
     * click
     * @param e event
     * @param cellElement cell element
     * @param cellInfo cell info
     * @returns
     */
    click(e: Event, cellElement: HTMLElement, cellInfo: CellInfo): void;
    supportsEdit(): boolean;
    alignStyle(): string;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
