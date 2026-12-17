import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { TextAbstractRenderer } from './TextAbstractRenderer';
/**
 * number renderer
 *
 * @class NumberEditRenderer
 * @typedef {NumberEditRenderer}
 * @extends {TextAbstractRenderer}
 */
export declare class NumberEditRenderer extends TextAbstractRenderer {
    private readonly editRendererInfo;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    valid(value: string): boolean;
}
