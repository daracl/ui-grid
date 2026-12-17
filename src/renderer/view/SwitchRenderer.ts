import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridOptions } from '@/types/GridOptions';
import type { GridMain } from '@/view/GridMain';
import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { ensureSwitchSlider, updateSwitchSlider } from '@/util/rendererUtils';

/**
 * 보기 전용 switch renderer.
 * 편집용 switch 와 같은 모양으로 그리지만 클릭해도 값이 바뀌지 않는다.
 *
 * @class SwitchRenderer
 * @typedef {SwitchRenderer}
 * @extends {ViewCellRenderer}
 */
export class SwitchRenderer extends ViewCellRenderer {
  private readonly trueValue: string | boolean;
  private readonly falseValue: string | boolean;
  private readonly showLabel: boolean;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);

    const rendererInfo = this.field.renderer;
    this.showLabel = rendererInfo.showLabel ?? false;
    this.trueValue = rendererInfo.trueValue ?? true;
    this.falseValue = rendererInfo.falseValue ?? false;
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const val = this.getValue(cellInfo.item);
    const checked = val === this.trueValue;

    const { slider, created } = ensureSwitchSlider(element, this.showLabel);

    if (created) {
      slider.classList.add('dg-readonly');
    }

    this.tooltip(slider, val);
    updateSwitchSlider(slider, checked, this.showLabel ? `${checked ? this.trueValue : this.falseValue}` : undefined);
  }

  public isReadOnly() {
    return true;
  }

  public alignStyle(): string {
    return TEXT_ALIGN_STYLE.center;
  }

  public getMinWidth(_cfg: Config, _opts: GridOptions) {
    return 50;
  }
}
