import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import type { GridMain } from '@/view/GridMain';
import { ToolBarRenderer } from '../ToolBarRenderer';

/**
 * text renderer
 *
 * @typedef {TextRenderer}
 * @extends {ToolBarRenderer}
 */
export class TextRenderer extends ToolBarRenderer {
  private editElement: HTMLInputElement;
  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(element: HTMLElement): void {
    const controlElement = this.getControlElement(element);

    const editElement = this.textRender(controlElement, 'text');

    this.editElement = editElement;
    this.initTextEvt(editElement);
  }

  public getValue() {
    return this.editElement.value;
  }

  public setValue(value: string) {
    this.editElement.value = value;
  }
}
