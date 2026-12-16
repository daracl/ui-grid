import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';

/**
 * number renderer
 *
 * @typedef {NumberRenderer}
 * @extends {ViewCellRenderer}
 */
export class NumberRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const item = cellInfo.item;

    const renderValue = this.getValue(item);

    if (element.textContent !== renderValue) {
      element.textContent = renderValue;
      this.tooltip(element, renderValue);
    }
  }

  public alignStyle(): string {
    return TEXT_ALIGN_STYLE.right;
  }

  public supportsEdit() {
    return true;
  }
}
