import { FIELD_LAYER_CLASS } from '@/constants';
import { EditCellRenderer } from '@/renderer/EditCellRenderer';
import { stringValidator } from '@/rule/stringValidator';
import { getLayerElement } from '@/util/domUtils';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';

/**
 * text renderer
 *
 * @typedef {TextAbstractRenderer}
 * @extends {EditCellRenderer}
 */
export abstract class TextAbstractRenderer extends EditCellRenderer {
  protected editElement: HTMLInputElement;
  protected item: any;
  protected cellElement: HTMLElement;
  protected cellInfo: CellInfo;

  protected isShow: boolean;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  initEvt(editElement: HTMLElement, _item: any) {
    const { eventManager } = this.gridMain.config();

    eventManager.on({ el: editElement, type: 'blur' }, (e: FocusEvent) => {
      if (this.isShow) {
        this.setChangeValue(e);
      }
    });

    eventManager.on({ el: editElement, type: 'keydown' }, (e: KeyboardEvent) => {
      if (e.isComposing) return;
      const key = e.key;

      if (key === 'Enter' && this.field.editRenderer?.type !== 'textarea') {
        this.setChangeValue(e);
      } else if (key === 'Escape') {
        this.setChangeValue(e, true);
      }
    });
  }

  public getElementValue(): string {
    return this.editElement.value;
  }

  public setValue(e: Event, item: any, value: any, refresh = true) {
    // 붙여넣기는 render() 없이 호출되므로 검증할 행을 먼저 갱신한다.
    this.item = item;
    return super.setValue(e, item, value, refresh);
  }

  setChangeValue(e: Event, cancelFlag = false) {
    this.isShow = false;

    if (!cancelFlag && this.isCurrentItem(this.item)) {
      const value = this.getElementValue();
      if (this.setValue(e, this.item, value) === false && this.isCurrentItem(this.item)) {
        this.isShow = true;
        return false;
      }
    }

    if (this.isCurrentItem(this.item)) {
      this.field.$renderer.render(this.cellInfo, this.cellElement.firstElementChild as HTMLElement);
    }
    this.gridMain.hideLayer();

    this.completeEdit();
  }

  valid(value: string): any {
    const result = stringValidator(value, this.field, this.item, this.gridMain.config());

    if (result == null) {
      return true;
    }

    return !this.showInvalidMessage(result, this.cellElement);
  }

  protected textRender(cellInfo: CellInfo, element: HTMLElement, type: string): void {
    const item = cellInfo.item;

    this.cellInfo = cellInfo;
    this.item = item;
    this.cellElement = element;

    let editElement = this.editElement;
    if (!editElement) {
      editElement = getLayerElement('input', 'dg-edit-input ' + FIELD_LAYER_CLASS, cellInfo.c + '') as HTMLInputElement;
      editElement.type = type;
      editElement.name = this.field.$uid;
      editElement.setAttribute('autocomplete', 'off');

      this.rendererContainer.appendChild(editElement);
      this.editElement = editElement;

      this.initEvt(editElement, item);
    }

    this.isShow = true;
    this.openCellLayer(editElement, element);

    const value = this.getValue(item, cellInfo.inputValue);
    editElement.value = value;
    editElement.focus();
    // setTimeout(() => {}, 100);
  }

  public destroy(): void {
    this.isShow = false;
    this.editElement?.remove();
    this.item = undefined;
    super.destroy();
  }
}
