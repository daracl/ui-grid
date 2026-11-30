import { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import { isHTMLElement, setSafeHtml } from '@/util/utils';
import { GridMain } from '@/view/GridMain';
import { CellInfo, Config } from '@t/GridConfig';
import { FieldItem } from '@t/GridField';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { GridOptions } from '@/types/GridOptions';

/**
 * html renderer
 *
 * @class HtmlRenderer
 * @typedef {HtmlRenderer}
 * @extends {ViewCellRenderer}
 */
export class HtmlRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number {
    return this.measureDomContent(
      item,
      rowIndex,
      (element) => {
        this.renderContent(
          { item, rowIndex, viewItem: cfg.dataManager.getViewItems()[rowIndex] } as CellInfo,
          element,
          true,
        );
      },
      measurement,
    );
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.renderContent(cellInfo, element, false);
  }

  private renderContent(cellInfo: CellInfo, element: HTMLElement, measuring: boolean): void {
    const item = cellInfo.item;
    const value = this.getValue(item);

    const refValue = this.getRefValue(value, item) as any;

    if (refValue) {
      const template = measuring && isHTMLElement(refValue) ? refValue.cloneNode(true) : refValue;

      if (isHTMLElement(template)) {
        const oldEl = element.firstChild;
        if (oldEl) {
          element.replaceChild(template, oldEl);
        } else {
          element.appendChild(template);
        }
      } else {
        setSafeHtml(element, template);
      }
    } else {
      setSafeHtml(element, value);
    }
  }

  public getMinWidth(cfg: Config, opts: GridOptions) {
    return 60;
  }
}
