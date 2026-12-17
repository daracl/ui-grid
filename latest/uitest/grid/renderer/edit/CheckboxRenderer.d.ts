import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { ValidResult } from '../../types/ValidResult.js';
import type { GridMain } from '../../view/GridMain.js';
import { EditCellRenderer } from '../EditCellRenderer.js';
/**
 * checkbox renderer
 *
 * @class CheckboxRenderer
 * @typedef {CheckboxRenderer}
 * @extends {EditCellRenderer}
 */
export declare class CheckboxRenderer extends EditCellRenderer {
    private readonly trueValue;
    private readonly falseValue;
    private readonly showLabel;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    initClick(contentElement: HTMLElement): void;
    valid(_value: any): ValidResult | boolean;
    supportsInteraction(): boolean;
    alignStyle(): string;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
