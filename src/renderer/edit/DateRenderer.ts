import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { TextAbstractRenderer } from './TextAbstractRenderer';

/**
 * date renderer
 *
 * @typedef {DateRenderer}
 * @extends {TextAbstractRenderer}
 */
export class DateRenderer extends TextAbstractRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.textRender(cellInfo, element, 'date');
  }
}
