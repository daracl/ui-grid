import type { ResolvedToolbarFieldItem } from '../../types/Toolbar.js';
import type { GridMain } from '../../view/GridMain.js';
import { ToolBarRenderer } from '../ToolBarRenderer';
/**
 * button renderer
 * @class ButtonRenderer
 * @typedef {ButtonRenderer}
 * @extends {ToolBarRenderer}
 */
export declare class ButtonRenderer extends ToolBarRenderer {
    constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain);
    render(element: HTMLElement): void;
    initEvent(contentElement: HTMLElement): void;
    getValue(): string;
    supportsEdit(): boolean;
    setValue(_value: string | string[]): void;
}
