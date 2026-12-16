import { EditCellRenderer } from '@/renderer/EditCellRenderer';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo } from '@t/GridConfig';

/**
 * range renderer
 *
 * @class RangeRenderer
 * @typedef {RangeRenderer}
 * @extends {EditCellRenderer}
 */
export class RangeRenderer extends EditCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const item = cellInfo.item;
    element.innerHTML = '<input type="range">';

    this.getValue(item, cellInfo.inputValue);
  }

  valid(_element: HTMLElement): any {
    return true;
  }
}
