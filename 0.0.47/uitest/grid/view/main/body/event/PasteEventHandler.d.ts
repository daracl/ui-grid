import type { EventHandler } from '../../../../event/EventHandler.js';
import type { SelectionInfo } from '../../../../selection/selection.js';
import type { GridMain } from '../../../GridMain.js';
/**
 * paste event class
 */
export declare class PasteEvent implements EventHandler {
    private readonly gridMain;
    private readonly selectionInfo;
    private pasteElement;
    constructor(gridMain: GridMain, selectionInfo: SelectionInfo);
    /**
     * init paste event
     */
    init(): void;
}
