import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridOptions } from '@/types/GridOptions';
import type { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import type { GridMain } from '@/view/GridMain';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { isHTMLElement, setSafeHtml } from '@/util/utils';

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

  public getMinWidth(_cfg: Config, _opts: GridOptions) {
    return 60;
  }
}
