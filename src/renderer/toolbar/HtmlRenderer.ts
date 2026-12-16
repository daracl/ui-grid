import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import { isFunction, setSafeHtml } from '@/util/utils';
import type { GridMain } from '@/view/GridMain';
import { ToolBarRenderer } from '../ToolBarRenderer';

/**
 * html renderer
 *
 * @class HtmlRenderer
 * @typedef {HtmlRenderer}
 * @extends {ToolBarRenderer}
 */
export class HtmlRenderer extends ToolBarRenderer {
  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(element: HTMLElement): void {
    const controlElement = this.getControlElement(element);

    controlElement.classList.add(this.getRendererClassName('dg-html'));

    const defaultValue = this.field.defaultValue;

    if (!defaultValue) return;

    if (isFunction<(field: ResolvedToolbarFieldItem) => string>(defaultValue)) {
      setSafeHtml(controlElement, defaultValue(this.field));
    } else {
      setSafeHtml(controlElement, defaultValue);
    }
  }

  public getValue() {
    return '';
  }

  public supportsEdit() {
    return false;
  }

  public setValue(_value: string) {
    // ignore
  }
}
