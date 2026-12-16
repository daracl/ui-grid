import { EditCellRenderer } from '@/renderer/EditCellRenderer';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo } from '@t/GridConfig';

/**
 * custom renderer
 *
 * @class CustomEditRenderer
 * @typedef {CustomEditRenderer}
 * @extends {EditCellRenderer}
 */
export class CustomEditRenderer extends EditCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const item = cellInfo.item;
    element.innerHTML = '<input type="text">';

    this.getValue(item, cellInfo.inputValue);
  }

  valid(_element: HTMLElement): any {
    return true;
  }
}
