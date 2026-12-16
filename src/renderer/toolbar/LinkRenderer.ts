import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import type { GridMain } from '@/view/GridMain';
import { isFunction, isSafeUrl } from '@/util/utils';
import { ToolBarRenderer } from '../ToolBarRenderer';

/**
 * link renderer
 *
 * @class LinkRenderer
 * @typedef {LinkRenderer}
 */
export class LinkRenderer extends ToolBarRenderer {
  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(element: HTMLElement): void {
    const controlElement = this.getControlElement(element);

    const defaultValue = this.field.defaultValue;

    if (!defaultValue) return;

    const refValue = isFunction(defaultValue) ? defaultValue(this.field) : defaultValue;

    // 최초 렌더링 시만 생성
    const aElement = document.createElement('a');
    aElement.className = this.getRendererClassName('dg-link');
    controlElement.appendChild(aElement);
    this.initEvent(aElement);
    aElement.href = 'javascript:void(0);';

    if (refValue?.href) {
      // javascript: 등 허용되지 않은 스킴은 기본 href 를 유지합니다.
      if (typeof refValue.href === 'string' && isSafeUrl(refValue.href)) aElement.href = refValue.href;

      if (refValue.target) {
        aElement.target = refValue.target;
        aElement.rel = 'noopener noreferrer';
      }
    }

    aElement.textContent = refValue.label ?? this.field.label;
  }

  initEvent(contentElement: HTMLElement) {
    const cfg = this.gridMain.config();
    cfg.eventManager.on({ el: contentElement, type: 'pointerdown' }, (e: UIEvent) => {
      this.click(e, contentElement);
    });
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
