import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import type { GridMain } from '@/view/GridMain';
import { ToolBarRenderer } from '../ToolBarRenderer';

/**
 * custom renderer
 *
 * @class CustomRenderer
 * @typedef {CustomRenderer}
 * @extends {ToolBarRenderer}
 */
export class CustomRenderer extends ToolBarRenderer {
  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public getValue() {
    return '';
  }

  public render(element: HTMLElement): void {
    const controlElement = this.getControlElement(element);

    controlElement.innerHTML = '<input type="text">';
  }

  valid(_element: HTMLElement): any {
    return true;
  }

  public setValue(_values: any): void {
    //
  }
}
