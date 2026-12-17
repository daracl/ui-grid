import type { ResolvedToolbarFieldItem } from '../../types/Toolbar.js';
import type { GridMain } from '../../view/GridMain.js';
import { ToolBarRenderer } from '../ToolBarRenderer';
/**
 * custom renderer
 *
 * @class CustomRenderer
 * @typedef {CustomRenderer}
 * @extends {ToolBarRenderer}
 */
export declare class CustomRenderer extends ToolBarRenderer {
    constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain);
    getValue(): string;
    render(element: HTMLElement): void;
    valid(_element: HTMLElement): any;
    setValue(_values: any): void;
}
