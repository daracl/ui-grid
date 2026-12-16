import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridMain } from '@/view/GridMain';
import { TextAbstractRenderer } from './TextAbstractRenderer';

/**
 * time renderer
 *
 * @typedef {TimeRenderer}
 * @extends {TextAbstractRenderer}
 */
export class TimeRenderer extends TextAbstractRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.textRender(cellInfo, element, 'time');
  }
}
