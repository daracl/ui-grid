import type { Header } from './Header';
import type { EventHandler } from '../../../event/EventHandler.js';
import type { GridMain } from '../../GridMain.js';
/**
 * sort button event class
 *
 * @class SortButtonEvent
 * @typedef {SortButtonEvent }
 */
export declare class SortButtonEvent implements EventHandler {
    private readonly gridMain;
    private readonly header;
    private readonly sortOpts;
    constructor(gridMain: GridMain, header: Header);
    /**
     * init
     *
     */
    init(): void;
}
