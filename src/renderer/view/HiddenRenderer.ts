import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';

/**
 * hidden renderer
 *
 * @class HiddenRenderer
 * @typedef {HiddenRenderer}
 * @extends {ViewCellRenderer}
 */
export class HiddenRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(_cellInfo: CellInfo, _element: HTMLElement): void {
    // intentionally empty
  }
}
