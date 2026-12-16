import type { OptionCallback } from '@/types/Common';
import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import type { GridMain } from '@/view/GridMain';
import { createHTMLElement } from '@/util/domUtils';
import { isFunction } from '@/util/utils';
import { ToolBarRenderer } from '../ToolBarRenderer';

/**
 * label renderer
 *
 * @typedef {LabelRenderer}
 * @extends {ToolBarRenderer}
 */
export class LabelRenderer extends ToolBarRenderer {
  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(element: HTMLElement): void {
    const controlElement = this.getControlElement(element);

    let className = '';
    const rendererClassName = this.field?.rendererClassName;
    if (rendererClassName) {
      if (isFunction<OptionCallback>(rendererClassName)) {
        className = rendererClassName(this.field);
      } else {
        className = rendererClassName;
      }
    }

    const spanElement = createHTMLElement('span', className, {}) as HTMLInputElement;

    spanElement.textContent = this.field.label || '';
    controlElement.appendChild(spanElement);
  }

  public getValue() {
    return '';
  }

  public setValue(_value: string) {
    // ignore
  }
}
