import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { ValidResult } from '../../types/ValidResult.js';
import type { GridMain } from '../../view/GridMain.js';
import { EditCellRenderer } from '../EditCellRenderer.js';
/**
 * Switch renderer
 *
 * @class SwitchRenderer
 * @typedef {SwitchRenderer}
 * @extends {EditCellRenderer}
 */
export declare class SwitchRenderer extends EditCellRenderer {
    private readonly trueValue;
    private readonly falseValue;
    private readonly showLabel;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    toggle(sliderElement: HTMLElement, value: string | boolean): void;
    initClick(contentElement: HTMLElement): void;
    valid(_value: any): ValidResult | boolean;
    supportsInteraction(): boolean;
    alignStyle(): string;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
