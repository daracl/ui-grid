import type { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import { getRendererVariantClass, getWhiteSpaceInfo, resolveClassName } from '@/util/styleUtils';
import type { FieldItem } from '@t/GridField';

import type { RefValue } from '@/types/RefValue';
import { formatValue } from '@/util/formatUtils';
import { isFunction, isString } from '@/util/utils';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo, Config } from '@t/GridConfig';
import { isBlank } from '../util/utils';
import { CellRenderer } from './CellRenderer';

export abstract class ViewCellRenderer extends CellRenderer {
  private readonly isRefFunction: boolean;
  private readonly isRefString: boolean;
  private readonly isVauleFunction: boolean;
  protected readonly refValue: any;
  protected isClick = false;
  protected readonly cfg: Config;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
    this.cfg = this.gridMain.config();
    const refValue = field.renderer.refValue;
    this.isRefFunction = isFunction(refValue);
    this.isRefString = isString(refValue);
    this.isVauleFunction = isFunction(field.getValue);

    if (this.isRefString || this.isRefFunction) {
      this.refValue = refValue;
    } else {
      this.refValue = refValue ?? {};
    }

    this.isClick = isFunction(this.field.renderer.click);
  }

  /** 실제 그리드의 스타일 문맥에서 이벤트 없는 콘텐츠의 자연 너비를 측정한다. */
  protected measureDomContent(
    item: any,
    rowIndex: number,
    render: (element: HTMLElement) => void,
    measurement?: ColumnWidthMeasurement,
  ): number {
    const root = this.gridMain.element().getElement();
    const col = this.cfg.currentFields.indexOf(this.field);
    const regionName =
      col < this.cfg.fixedLeftIndex
        ? 'left'
        : this.cfg.fixedRightIndex > 0 && col >= this.cfg.fixedRightIndex
          ? 'right'
          : 'center';
    const region = root.querySelector('.dg-body > .dg-region[data-region="' + regionName + '"]');
    if (!region) return super.measureContentWidth(this.cfg, item, rowIndex, measurement);

    const table = document.createElement('table');
    table.className = 'dg-body-table';
    table.setAttribute('aria-hidden', 'true');
    table.style.cssText =
      'position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:max-content!important;max-width:none;table-layout:auto;';
    const row = table.createTBody().insertRow();
    row.className = 'dg-row';
    row.dataset.row = String(rowIndex);
    const cell = row.insertCell();
    cell.className = 'dg-cell';
    cell.classList.add(
      ...resolveClassName(this.field.cellClassName, { rowIdx: rowIndex, col, field: this.field, item }),
    );
    cell.style.cssText = 'width:max-content;max-width:none;';
    const element = document.createElement('div');
    const whiteSpace = getWhiteSpaceInfo(this.field);
    element.className = [
      'dg-cell-renderer',
      'dg-ellipsis',
      'dg-' + this.field.renderer.type,
      this.field.$alignStyle,
      whiteSpace.className,
      getRendererVariantClass(this.field.renderer),
    ]
      .filter(Boolean)
      .join(' ');
    element.style.cssText = whiteSpace.style || '';
    element.style.width = 'max-content';
    element.style.maxWidth = 'none';
    element.style.overflow = 'visible';
    cell.appendChild(element);
    try {
      render(element);
      if (measurement) {
        measurement.add(region, table, cell);
        return 0;
      }
      region.appendChild(table);
      return Math.ceil(cell.getBoundingClientRect().width);
    } finally {
      if (!measurement) table.remove();
    }
  }

  public getRefValue(value: any, rowItem?: any): RefValue {
    if (this.isRefFunction) {
      return this.refValue.call(null, this.field, value, rowItem);
    }

    if (this.isRefString) return { label: this.refValue } as RefValue;

    return this.refValue[value];
  }

  /**
   * 값 얻기
   * @param rowItem row item
   * @returns
   */
  public getValue(rowItem: any): any {
    const val = rowItem[this.fieldName];

    if (this.isVauleFunction) {
      return this.field.getValue?.({ field: this.field, item: rowItem });
    }

    if (this.field.displayFormat) {
      return formatValue(val, this.field.displayFormat);
    }

    if (isBlank(val) && !isBlank(this.field.defaultValue)) {
      return this.field.defaultValue;
    }

    return val;
  }

  public tooltip(element: HTMLElement, value: any) {
    if (this.enabledTooltip) {
      element.setAttribute('title', value);
    }
  }

  /**
   * cell click event
   * @param e click event object
   * @param eventElement  event element
   * @param cellInfo  cell info
   */
  public click(e: Event, eventElement: HTMLElement, cellInfo: CellInfo) {
    if (this.isClick) {
      this.field.renderer.click?.call(null, cellInfo);
    }
  }

  /**
   * 랜더러가 editor 랜더러 인지 여부
   *
   * @returns {boolean}
   */
  public supportsEdit() {
    return false;
  }

  public isClickEnabled() {
    return this.isClick;
  }
}
