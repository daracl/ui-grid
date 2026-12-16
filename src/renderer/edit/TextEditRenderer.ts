import type { GridMain } from '@/view/GridMain';
import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import { TextAbstractRenderer } from './TextAbstractRenderer';

/**
 * text edit renderer
 *
 * @typedef {TextEditRenderer}
 * @extends {TextAbstractRenderer}
 */
export class TextEditRenderer extends TextAbstractRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.textRender(cellInfo, element, 'text');
  }
}
