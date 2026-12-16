import type { FieldItem } from '@t/GridField';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo } from '@t/GridConfig';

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
