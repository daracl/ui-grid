import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';

/**
 * view custom renderer
 *
 * @class ViewCustomRenderer
 * @typedef {ViewCustomRenderer}
 * @extends {ViewCellRenderer}
 */
export class ViewCustomRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    element.innerHTML = '<input type="text">';
  }
}
