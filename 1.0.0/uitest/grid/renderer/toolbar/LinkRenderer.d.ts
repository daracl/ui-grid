import type { ResolvedToolbarFieldItem } from '../../types/Toolbar.js';
import type { GridMain } from '../../view/GridMain.js';
import { ToolBarRenderer } from '../ToolBarRenderer';
/**
 * link renderer
 *
 * @class LinkRenderer
 * @typedef {LinkRenderer}
 */
export declare class LinkRenderer extends ToolBarRenderer {
    constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain);
    render(element: HTMLElement): void;
    initEvent(contentElement: HTMLElement): void;
    getValue(): string;
    supportsEdit(): boolean;
    setValue(_value: string): void;
}
