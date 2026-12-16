import type { Config, Selection } from '@t/GridConfig';
import type { FooterOptions } from '@t/GridOptions';

import { AlignStyleMap } from '@/constants';
import type { DaraElement } from '@/element/DaraElement';
import type { SelectionInfo } from '@/selection/selection';
import { html } from '@/util/htmlTemplate';
import { getPagingInfo } from '@/util/pagingUtil';
import type { PagingInfo } from '@t/PagingInfo';
import type { GridMain } from '../GridMain';
import { arrayCopy, intValue, isFunction, isString, isUndefined, replaceMesasgeFormat } from '@/util/utils';

/**
 * Footer class
 *
 * @class Footer
 * @typedef {Footer}
 */
export class Footer {
  private readonly gridMain: GridMain;

  private readonly footerOpts: FooterOptions;

  private selectionStatusElement: DaraElement;

  private footerElement: DaraElement;

  private readonly selectionInfo: SelectionInfo;

  private readonly cfg: Config;

  private readonly isSelectionInfo: boolean;

  private pagingInfoElement: DaraElement;

  private paingElement: DaraElement;

  private readonly _isActive: boolean;

  constructor(gridMain: GridMain) {
    this.footerOpts = gridMain.options().footer;
    this.gridMain = gridMain;
    this._isActive = this.footerOpts?.enabled ?? false;

    if (!this._isActive) {
      return;
    }

    this.selectionInfo = gridMain.selectionInfo;
    this.cfg = this.gridMain.config();
    this.isSelectionInfo = !isUndefined(this.footerOpts.selection);
  }

  /**
   * init footer event
   */
  init() {
    const footerElement = this.gridMain.element().findDaraElement('.dg-footer');

    if (!this.isEnabled()) {
      footerElement.getElement().remove();
      return;
    }

    this.footerElement = footerElement;

    this.selectionStatusElement = footerElement.findDaraElement('.dg-selection-status');

    footerElement.css({ height: `${this.cfg.dimensions.footerHeight}px` });
    footerElement
      .findDaraElement('.dg-status')
      .addClass(AlignStyleMap[this.footerOpts.selection?.position ?? 'center']);

    if (this.footerOpts.paging?.enabled) {
      this.paingElement = footerElement.findDaraElement('.dg-paging');
      this.pagingInfoElement = footerElement.findDaraElement('.dg-paging-info');
      this.paingElement.addClass(AlignStyleMap[this.footerOpts.paging?.position ?? 'center']);
      this.pagingInfoElement.addClass(AlignStyleMap[this.footerOpts.paging?.formatPosition ?? 'center']);

      // selection 상태와 paging 메시지가 모두 표시되지 않으면 paging 영역이 전체 폭을 사용한다.
      const hideSelectionStatus = !(this.isSelectionInfo && this.footerOpts.selection?.showSummary);
      const hidePagingFormat = this.footerOpts.paging?.format === false;
      if (hideSelectionStatus && hidePagingFormat) {
        footerElement.addClass('dg-paging-full');
      }
      this.setPagingTemplate(this.cfg.paging);

      this.initPagingEvent();
    }
  }

  public isEnabled() {
    return this._isActive;
  }

  /**
   * init paging event
   */
  initPagingEvent() {
    const pagingCallback = this.footerOpts.paging?.callback;
    const pagingElement = this.paingElement.getElement();
    this.cfg.eventManager.on({ el: pagingElement, type: 'click', selector: '.dg-page-num' }, (e: UIEvent) => {
      const pageNumElement = (e.target as HTMLElement).closest('.dg-page-num');

      const pageNum = intValue((pageNumElement as HTMLElement)?.dataset.pageNo) ?? '1';

      if (pagingCallback) {
        pagingCallback(pageNum);
      } else {
        this.goPage(pageNum, true);
      }

      return true;
    });
  }

  public goPage(pageNum: number, drawFlag = true) {
    if (isUndefined(this.footerOpts.paging)) {
      throw new Error('Paging is not enabled');
    }

    const pagingInfo = this.cfg.paging;
    pagingInfo.page = pageNum;
    pagingInfo.totalCount = pagingInfo.totalCount > 0 ? pagingInfo.totalCount : this.cfg.dataInfo.rowLength;

    if (pagingInfo.totalCount < 1) {
      this.setPagingInfo({ totalCount: 0 } as PagingInfo);
      this.paingElement.empty();
      return;
    }

    const pagingViewInfo = getPagingInfo(
      pagingInfo.totalCount,
      pagingInfo.page,
      pagingInfo.pageSize,
      pagingInfo.unitPage,
    );

    this.setPagingTemplate(pagingViewInfo);

    const pageSize = pagingViewInfo?.pageSize;
    const startIdx = (pagingViewInfo?.page - 1) * pageSize;

    const viewItems = arrayCopy(this.cfg.dataManager.getPagingViewItems(), startIdx, startIdx + pageSize);

    this.cfg.dataManager.setViewItems(viewItems);

    if (drawFlag) {
      this.gridMain.selectionInfo.setSelectionRangeInfo({} as Selection, true);
      this.gridMain.getScroll().moveVerticalScroll({ rowIdx: 0 });
      this.gridMain.refreshBody(drawFlag, 'footer draw');
    }
  }

  /**
   * selection status info
   *
   * @public
   @param {*} _dataInfo selection info
   */
  public setSelectionStatus(_dataInfo?: any) {
    if (this.isSelectionInfo && this.footerOpts.enabled && this.footerOpts.selection?.showSummary) {
      const dataInfo = this.selectionInfo.selectionData('json', true);

      if (!isUndefined(dataInfo) && dataInfo?.summary?.count > 1) {
        const selectionFormat = this.footerOpts.selection?.format;
        let statusText = '';
        if (isString(selectionFormat)) {
          dataInfo.summary.enabledSummary = dataInfo.summary.numFieldCount > 0;
          statusText = replaceMesasgeFormat(selectionFormat, dataInfo.summary);
        } else if (isFunction<(data: any) => string>(selectionFormat)) {
          statusText = selectionFormat(dataInfo);
        }

        this.selectionStatusElement.text(statusText);
      } else {
        this.selectionStatusElement.text('');
      }
    }
  }

  /**
   * set paging info
   *
   * @param pagingInfo paging info
   */
  private setPagingInfo(pagingInfo: PagingInfo) {
    if (this.footerOpts.paging?.enabled) {
      const pageSize = pagingInfo.pageSize;

      const start = (pagingInfo.page - 1) * pageSize;

      const statusInfo: any = {
        start: start + 1,
        end: start + pageSize,
        total: pagingInfo.totalCount,
      };

      statusInfo.end = statusInfo.end > pagingInfo.totalCount ? pagingInfo.totalCount : statusInfo.end;

      if (pagingInfo.totalCount > 0) {
        const pagingFormat = this.footerOpts.paging?.format;
        let pagingText = '';
        if (isString(pagingFormat)) {
          pagingText = replaceMesasgeFormat(pagingFormat, statusInfo);
        } else if (isFunction<(data: any) => string>(pagingFormat)) {
          pagingText = pagingFormat(statusInfo);
        }

        this.pagingInfoElement.text(pagingText);
      } else {
        this.pagingInfoElement.text('');
      }
    }
  }

  /**
   * paging
   *
   * @public
   * @param {PagingInfo} pagingInfo paging info
   * @returns {this}
   */
  public setPagingTemplate(pagingInfo: PagingInfo) {
    this.cfg.paging = pagingInfo;

    this.setPagingInfo(pagingInfo);

    if (pagingInfo.totalPages < 1) {
      this.paingElement.empty();
      return;
    }

    let currentPage = pagingInfo.page;
    if (currentPage == 0) currentPage = 1;
    const preP_is = pagingInfo.prePage_is;
    const currS = pagingInfo.currStartPage;
    let currE = pagingInfo.currEndPage;
    if (currE == 0) currE = 1;
    const nextO = 1 * currentPage + 1;
    const preO = currentPage - 1;
    const strHTML = [];

    strHTML.push('<ul >');

    if (currentPage <= 1) {
      strHTML.push(' <li class="disabled page-icon"><a href="javascript:">&laquo;</a></li>');
    } else {
      strHTML.push(
        ' <li><a href="javascript:" class="dg-page-num page-icon" data-page-no="' + preO + '">&laquo;</a></li>',
      );
    }

    if (preP_is && currE - pagingInfo.unitPage >= 0) {
      strHTML.push(' <li class="dg-page-num" data-page-no="1"><a href="javascript:" >1...</a></li>');
    }

    let no = 0;
    for (no = currS * 1; no <= currE * 1; no++) {
      if (no == currentPage) {
        strHTML.push(' <li class="active"><a href="javascript:">' + no + '</a></li>');
      } else {
        strHTML.push(' <li class="dg-page-num" data-page-no="' + no + '"><a href="javascript:" >' + no + '</a></li>');
      }
    }

    if (currS + pagingInfo.unitPage < pagingInfo.totalPages) {
      strHTML.push(
        html`<li class="dg-page-num" data-page-no="${pagingInfo.totalPages}">
          ...<a href="javascript:">${pagingInfo.totalPages}</a>
        </li>`,
      );
    }

    if (currentPage == currE) {
      strHTML.push(' <li class="disabled"><a href="javascript:">&raquo;</a></li>');
    } else {
      strHTML.push(` <li><a href="javascript:" class="dg-page-num page-icon" data-page-no="${nextO}">&raquo;</a></li>`);
    }

    strHTML.push('</ul>');

    this.paingElement.html(strHTML.join(''));
  }
}
