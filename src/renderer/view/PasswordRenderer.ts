import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';

/**
 * password renderer
 *
 * @typedef {PasswordRenderer}
 * @extends {ViewCellRenderer}
 */
export class PasswordRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const masked = '********';

    if (element.textContent !== masked) {
      element.textContent = masked;
    }
  }

  public alignStyle() {
    return TEXT_ALIGN_STYLE.center;
  }

  public supportsEdit() {
    return true;
  }
}
