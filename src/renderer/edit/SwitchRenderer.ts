import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { EditCellRenderer } from '@/renderer/EditCellRenderer';
import type { GridOptions } from '@/types/GridOptions';
import type { ValidResult } from '@/types/ValidResult';
import { hasClass } from '@/util/domUtils';
import { getCellInfo } from '@/util/gridUtils';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';

/**
 * Switch renderer
 *
 * @class SwitchRenderer
 * @typedef {SwitchRenderer}
 * @extends {EditCellRenderer}
 */
export class SwitchRenderer extends EditCellRenderer {
  private readonly trueValue: string | boolean;
  private readonly falseValue: string | boolean;
  private readonly showLabel: boolean;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);

    const rendererInfo = this.field.editRenderer;
    this.showLabel = rendererInfo.showLabel ?? false;
    this.trueValue = rendererInfo.trueValue ?? true;
    this.falseValue = rendererInfo.falseValue ?? false;
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const val = this.getValue(cellInfo.item, cellInfo.inputValue);

    let slider = element.firstElementChild as HTMLElement;

    // 최초 렌더링 시 구조 생성
    if (!slider) {
      slider = document.createElement('div');
      slider.className = 'dg-slider';

      if (this.showLabel) {
        const label = document.createElement('span');
        label.className = 'dg-slider-label';
        slider.appendChild(label);
      }

      element.appendChild(slider);

      if (this.isEditable()) {
        this.initClick(slider);
      }
    }

    this.tooltip(slider, val);
    this.toggle(slider, val);
  }

  public toggle(sliderElement: HTMLElement, value: string | boolean) {
    const checked = value === this.trueValue;

    if (this.showLabel) {
      const labelElement = sliderElement.querySelector('.dg-slider-label');
      if (labelElement) labelElement.textContent = (checked ? this.trueValue : this.falseValue) + '';
    }

    sliderElement.classList.toggle('dg-checked', checked);
  }

  initClick(contentElement: HTMLElement) {
    const cfg = this.gridMain.config();

    cfg.eventManager.on({ el: contentElement, type: 'click' }, (e: UIEvent) => {
      const cellElement = this.getClosestCellElement(contentElement);

      const cellInfo = getCellInfo(cfg, cellElement);

      const checked = !hasClass(contentElement, 'dg-checked');

      this.toggle(contentElement, checked);

      const item = cellInfo.item;

      this.setValue(e, item, checked ? this.trueValue : this.falseValue);

      this.render(cellInfo, cellElement);
    });
  }

  public valid(_value: any): ValidResult | boolean {
    return true;
  }

  public supportsInteraction() {
    return true;
  }

  public alignStyle(): string {
    return TEXT_ALIGN_STYLE.center;
  }

  public getMinWidth(_cfg: Config, _opts: GridOptions) {
    return 50;
  }
}
