import type { ResolvedToolbarFieldItem } from '../../types/Toolbar.js';
import type { GridMain } from '../../view/GridMain.js';
import { ToolBarRenderer } from '../ToolBarRenderer';
/**
 * label renderer
 *
 * @typedef {LabelRenderer}
 * @extends {ToolBarRenderer}
 */
export declare class LabelRenderer extends ToolBarRenderer {
    constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain);
    render(element: HTMLElement): void;
    getValue(): string;
    setValue(_value: string): void;
}
