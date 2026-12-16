import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { EditCellRenderer } from '@/renderer/EditCellRenderer';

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
