import type { ViewCellRenderer } from '../renderer/ViewCellRenderer.js';
import type { CellInfo, Config } from '../types/GridConfig.js';
/**
 * click event
 * @param cfg config
 * @param contentElement cell element
 * @param context renderer
 */
export declare const viewRendererClickEvent: (cfg: Config, contentElement: HTMLElement, context: ViewCellRenderer, selectCell?: (event: Event, cell: HTMLElement, info: CellInfo) => void) => void;
