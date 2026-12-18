import type { ResolvedToolbarFieldItem } from '../../types/Toolbar.js';
import type { GridMain } from '../../view/GridMain.js';
import { ToolBarRenderer } from '../ToolBarRenderer';
/**
 * search renderer
 *
 * @class SearchRenderer
 * @typedef {SearchRenderer}
 * @extends {ToolBarRenderer}
 */
export declare class SearchRenderer extends ToolBarRenderer {
    private editElement;
    constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain);
    render(element: HTMLElement): void;
    initEvt(contentElement: HTMLInputElement, btnElement: HTMLElement): void;
    protected isSearchInput(): boolean;
    getValue(): string;
    setValue(value: string): void;
}
