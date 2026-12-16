import { ALL_SELECT_VALUE } from '@/constants';
import type { SearchMode } from '@/types/Common';
import { merge } from '@/util/utils';
import type { GridMain } from '@/view/GridMain';
import { DataSearch } from './DataSearch';

/**
 * api search class
 *
 * @class ApiDataSearch
 * @typedef {ApiDataSearch}
 */
export class ApiDataSearch extends DataSearch {
  constructor(gridMain: GridMain) {
    super(gridMain);
  }

  openSearch() {
    return true;
  }

  public search(searchText: string, opts: SearchMode) {
    const cfg = this.gridMain.config();

    const options = merge({}, this.defaultSearchOpts, opts);

    if (options.searchFields == ALL_SELECT_VALUE) {
      options.searchFields = this.allFieldNames;
    }

    if (searchText == '') {
      cfg.searchEnabled = false;
      this.setMatchCountText(true);
      this.gridMain.getBody().clearSearchHighlight();
    } else {
      cfg.searchEnabled = true;
    }

    cfg.dataManager.search(searchText, options);

    this.gridMain.refreshBody(true, 'search');

    const searchMatchInfo = this.cfg.searchMatchInfo;

    return { count: searchMatchInfo.matchCount, matchIndex: searchMatchInfo.currentMatchIndex };
  }

  setMatchCountText(_clear = false) {
    return;
  }
}
