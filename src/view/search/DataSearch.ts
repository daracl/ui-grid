import type { Config } from '@t/GridConfig';

import type { SearchOptions } from '@t/GridOptions';
import type { SearchMode } from '@/types/Common';
import type { GridMain } from '@/view/GridMain';
import { ALL_SELECT_VALUE, MATCH_WHOLE_REGEX, SearchDirectionMap } from '@/constants';
import { merge } from '@/util/utils';

/**
 * DataSearch class
 *
 * @class DataSearch
 * @typedef {DataSearch}
 */
export abstract class DataSearch {
  protected readonly gridMain: GridMain;

  protected readonly cfg: Config;

  protected readonly searchOpts: SearchOptions;

  protected readonly allFieldNames: string[] = [];

  protected readonly defaultSearchOpts: SearchOptions;

  protected readonly matchWholeRegex?: RegExp;

  constructor(gridMain: GridMain) {
    this.cfg = gridMain.config();
    this.searchOpts = gridMain.options().search;
    this.gridMain = gridMain;
    const searchOpts = this.searchOpts;

    const allFieldNames = [];
    for (const field of this.cfg.currentFields) {
      if (!field.$isAside) allFieldNames.push(field.name);
    }

    this.allFieldNames = allFieldNames;

    this.defaultSearchOpts = merge(
      {
        matchCase: false,
        matchWholeWord: false,
        useRegex: false,
        searchFields: ALL_SELECT_VALUE,
        matchWholeRegex: MATCH_WHOLE_REGEX,
        hideNonMatched: false,
        direction: SearchDirectionMap.NEXT,
      },
      {
        matchWholeRegex: searchOpts.matchWholeRegex ?? false,
        hideNonMatched: searchOpts.hideNonMatched ?? false,
      },
    );
  }

  public abstract openSearch(): boolean;

  public abstract search(searchText: string, opts: SearchMode): any;

  public abstract setMatchCountText(): void;

  /**
   * 화면 구조를 다시 만들 때(GridMain.rebuildFields) 새 검색 객체로 넘길 상태. 넘길 상태가 없으면 undefined.
   */
  public getState(): unknown {
    return undefined;
  }

  /**
   * getState 로 얻은 이전 검색 객체의 상태를 복원한다.
   */
  public restoreState(_state: unknown): void {}

  /**
   * 검색 객체가 만든 자원(하위 그리드, 전역 리스너 등)을 정리한다.
   */
  public destroy(): void {}
}
