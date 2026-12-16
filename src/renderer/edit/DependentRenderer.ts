import { EditCellRenderer } from '../EditCellRenderer';
import { RendererFactory } from '@/view/builder/RendererFactory';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { EditRendererInfo } from '@t/RendererInfo';
import { EDIT_RENDERER } from '@/constantRenders';

/** 같은 행의 값으로 편집기를 선택한다. */
export class DependentRenderer extends EditCellRenderer {
  private readonly editors = new Map<EditRendererInfo, { field: FieldItem; renderer: EditCellRenderer }>();
  private readonly fallback: EditRendererInfo;
  private readonly factory: RendererFactory;
  private active?: EditCellRenderer;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
    this.factory = new RendererFactory(gridMain);
    this.fallback = field.editRenderer.fallback ?? { type: 'text' };
    const configs = [...(field.editRenderer.cases ?? []).map((entry) => entry.renderer), this.fallback];
    for (const config of configs) {
      if (!config || config.type === 'dependent' || !Object.prototype.hasOwnProperty.call(EDIT_RENDERER, config.type)) {
        throw new Error('Invalid dependent renderer type: ' + config?.type);
      }
      // 상시 표시형 및 미완성 custom 편집기는 셀 DOM과 이벤트 계약이 다르다.
      if (['checkbox', 'switch', 'range', 'custom'].includes(config.type)) {
        throw new Error('Unsupported dependent renderer type: ' + config.type);
      }
    }
  }

  private select(item: any): EditCellRenderer {
    const options = this.field.editRenderer as EditRendererInfo;
    const config = options.cases?.find((entry) => entry.condition({ item, field: this.field }))?.renderer ?? this.fallback;
    let entry = this.editors.get(config);
    if (!entry) {
      const { cases, fallback, type, ...common } = options;
      const field = { ...this.field } as FieldItem;
      const renderer = this.factory.getEditRenderer(field, { ...common, ...config }, '');
      field.$editRenderer = renderer;
      entry = { field, renderer };
      this.editors.set(config, entry);
    }
    entry.field.$renderer = this.field.$renderer;
    this.active = entry.renderer;
    return entry.renderer;
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.select(cellInfo.item).render(cellInfo, element);
  }

  public setValue(e: Event, item: any, value: any, refresh = true) {
    return this.select(item).setValue(e, item, value, refresh);
  }

  public valid(value: any) {
    return this.active?.valid(value) ?? false;
  }

  public destroy(): void {
    this.editors.forEach(({ renderer }) => renderer.destroy());
    this.editors.clear();
    this.active = undefined;
  }
}
