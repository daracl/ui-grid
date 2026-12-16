import type { SearchDirection } from '@/constants';
import { ALL_SELECT_VALUE, SearchDirectionMap } from '@/constants';
import type { SearchMode } from '@/types/Common';
import { getLayerElement, hasClass, innerLayerPosition } from '@/util/domUtils';
import { isEnter, isEsc, stopPreventCancel } from '@/util/eventUtils';
import { html } from '@/util/htmlTemplate';
import { toggleClass } from '@/util/styleUtils';
import { merge, replaceXss } from '@/util/utils';
import type { GridMain } from '@/view/GridMain';
import { DataSearch } from './DataSearch';

/**
 * simple search class
 *
 * @class SimpleDataSearch
 * @typedef {SimpleDataSearch}
 */
export class SimpleDataSearch extends DataSearch {
  private searchElement: HTMLElement;

  private searchTextElement: HTMLInputElement;
  private searchFieldElement: HTMLSelectElement;
  private matchCountElement: HTMLSpanElement;

  constructor(gridMain: GridMain) {
    super(gridMain);
    this.createTemplate();
  }

  openSearch() {
    const gridMain = this.gridMain;
    const rendererContainer = gridMain.getRendererLayerElement();
    const searchElement = this.searchElement;
    const searchStyle = searchElement.style;

    const searchIconElement = gridMain.getHeader().getHeaderElement().find('.dg-search-icon');

    const openPosition = innerLayerPosition(rendererContainer, searchIconElement, searchElement);

    searchStyle.top = `${openPosition.top - 5}px`;
    searchStyle.left = `${openPosition.left + 12}px`;

    gridMain.openLayer(searchElement);

    this.searchTextElement.focus();

    return true;
  }

  createTemplate() {
    const searchOpts = this.searchOpts;

    if (searchOpts.mode != 'full') {
      this.simpleTemplate();
    }
  }

  /**
   * simple search template
   *
   * @private
   */
  private simpleTemplate() {
    const gridMain = this.gridMain;
    const rendererContainer = gridMain.getRendererLayerElement();

    const fields = this.cfg.currentFields;

    let searchElement = this.searchElement;
    if (!searchElement) {
      const template = [];

      searchElement = getLayerElement('div', 'dg-search-simple', 'help-tooltip');

      template.push(
        `<select class="dg-search-field"><option value="${ALL_SELECT_VALUE}">${replaceXss(gridMain
          .i18n()
          .getMessage('all'))}</option>`,
      );
      for (const field of fields) {
        if (field.$isAside) continue;
        template.push(`<option value="${replaceXss(String(field.name))}">${replaceXss(String(field.label ?? ''))}</option>`);
      }
      template.push('</select>');

      template.push(html`<div class="dg-search-container">
          <input type="text" class="dg-search-text" placeholder="Search" />
          <div class="dg-search-icons">
            <button class="dg-icon-button" type="button" data-search-type="mc" title="Match Case">Aa</button>
            <button class="dg-icon-button" type="button" data-search-type="mww" title="Match Whole Word">
              <span class="dg-whole-word-icon">ab</span>
            </button>
            <button class="dg-icon-button" type="button" data-search-type="regex" title="Use Regex">.*</button>
          </div>
        </div>
        <span class="dg-search-btn">
          <span class="dg-btn dg-search-prev" title="${replaceXss(gridMain.i18n().getMessage('prev'))}"></span>
          <span class="dg-btn dg-search-next" title="${replaceXss(gridMain.i18n().getMessage('next'))}"></span>
        </span>
        <span class="dgMatchCount"></span>`);

      searchElement.innerHTML = template.join('');

      rendererContainer.appendChild(searchElement);

      this.searchElement = searchElement;
    }

    this.searchTextElement = searchElement.querySelector('.dg-search-text') as HTMLInputElement;
    this.searchFieldElement = searchElement.querySelector('.dg-search-field') as HTMLSelectElement;
    this.matchCountElement = searchElement.querySelector('.dgMatchCount') as HTMLSpanElement;

    this.initSimpleModeEvent();
  }

  /**
   *  init simple search event
   */
  initSimpleModeEvent() {
    const cfg = this.gridMain.config();

    const eventManager = cfg.eventManager;
    const searchParameter = cfg.searchParameter;
    const searchTextElement = this.searchTextElement;

    eventManager.off(searchTextElement, 'keydown');
    eventManager.on({ el: searchTextElement, type: 'keydown' }, (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.isComposing) return;

      if (isEnter(e)) {
        e.preventDefault();
        this.simpleSearch(SearchDirectionMap.NEXT);
      } else if (isEsc(e)) {
        this.gridMain.hideLayer(this.searchElement);
      }
    });

    const searchPrevBtnElement = this.searchElement.querySelector('.dg-search-prev') as HTMLElement;

    eventManager.off(searchPrevBtnElement, 'pointerdown');
    eventManager.on({ el: searchPrevBtnElement, type: 'pointerdown' }, (e: UIEvent) => {
      stopPreventCancel(e);
      this.simpleSearch(SearchDirectionMap.PREV);
    });

    const searchNextBtnElement = this.searchElement.querySelector('.dg-search-next') as HTMLElement;

    eventManager.off(searchNextBtnElement, 'pointerdown');
    eventManager.on({ el: searchNextBtnElement, type: 'pointerdown' }, (e: UIEvent) => {
      stopPreventCancel(e);
      this.simpleSearch(SearchDirectionMap.NEXT);
    });

    const searchIconElement = this.searchElement.querySelectorAll('.dg-icon-button');

    eventManager.off(searchIconElement, 'pointerdown');
    eventManager.on({ el: searchIconElement, type: 'pointerdown' }, (e: UIEvent) => {
      stopPreventCancel(e);

      const evtElement = e.currentTarget as HTMLElement;

      const dataSearchType = evtElement.dataset.searchType; // getAttribute('data-search-type');

      const activeFlag = !hasClass(evtElement, 'on');

      if (dataSearchType == 'mc') {
        searchParameter.matchCase = activeFlag;
      } else if (dataSearchType == 'mww') {
        searchParameter.matchWholeWord = activeFlag;
      } else if (dataSearchType == 'regex') {
        searchParameter.useRegex = activeFlag;
      }

      toggleClass(evtElement, 'on');
    });
  }

  public search(searchText: string, opts: SearchMode): any {
    const cfg = this.gridMain.config();

    const options = merge({}, this.defaultSearchOpts, opts);

    if (options.searchFields == ALL_SELECT_VALUE) {
      options.searchFields = this.allFieldNames;
    }

    this.searchTextElement.value = searchText;
    if (searchText == '') {
      cfg.searchEnabled = false;
      this.setMatchCountText(true);
      this.gridMain.getBody().clearSearchHighlight();
    } else {
      cfg.searchEnabled = true;
    }

    cfg.dataManager.search(searchText, options);

    this.gridMain.refreshBody(true, 'search');
    this.gridMain.getHeader().setSearchIcon(cfg.searchEnabled);

    const searchMatchInfo = this.cfg.searchMatchInfo;

    return { count: searchMatchInfo.matchCount, matchIndex: searchMatchInfo.currentMatchIndex };
  }

  private simpleSearch(direction: SearchDirection) {
    const searchText = this.searchTextElement.value;
    const searchField = this.searchFieldElement.value || ALL_SELECT_VALUE;

    const cfg = this.gridMain.config();
    const searchParameter = cfg.searchParameter;

    searchParameter.searchText = searchText;
    searchParameter.searchFields = searchField;

    this.search(searchText, {
      matchCase: searchParameter.matchCase,
      matchWholeWord: searchParameter.matchWholeWord,
      useRegex: searchParameter.useRegex,
      searchFields: searchField,
      direction: direction,
    } as SearchMode);
  }

  setMatchCountText(clear = false) {
    if (clear) {
      this.matchCountElement.textContent = '';
      return;
    }
    const searchMatchInfo = this.cfg.searchMatchInfo;

    if (searchMatchInfo.matchCount > 0) {
      this.matchCountElement.textContent = searchMatchInfo.currentMatchIndex + '/' + searchMatchInfo.matchCount;
    } else {
      this.matchCountElement.textContent = '0/0';
    }
  }
}
