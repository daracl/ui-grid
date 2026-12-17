import type { SearchMode } from '../../types/Common.js';
import type { GridMain } from '../GridMain.js';
import { DataSearch } from './DataSearch';
/**
 * api search class
 *
 * @class ApiDataSearch
 * @typedef {ApiDataSearch}
 */
export declare class ApiDataSearch extends DataSearch {
    constructor(gridMain: GridMain);
    openSearch(): boolean;
    search(searchText: string, opts: SearchMode): {
        count: number;
        matchIndex: number;
    };
    setMatchCountText(_clear?: boolean): void;
}
