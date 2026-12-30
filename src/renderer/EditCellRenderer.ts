import type { FieldItem } from '@t/GridField';

import type { ValidResult } from '@t/ValidResult';
import type { GridMain } from '@/view/GridMain';
import { FIELD_LAYER_CLASS, ROW_FIELD } from '@/constants';
import { getElementRect, getLayerElement } from '@/util/domUtils';
import { isDeletedItem, isFieldEditable } from '@/util/gridUtils';
import { merge } from '@/util/utils';
import { CellRenderer } from './CellRenderer';

export abstract class EditCellRenderer extends CellRenderer {
  protected readonly rendererContainer: HTMLElement;

  private validatorElement: HTMLElement;

  private _editable: boolean;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);

    this.rendererContainer = this.gridMain.getRendererLayerElement();

    this._editable = isFieldEditable(this.gridMain.config(), field);
  }

  public isEditable() {
    return this._editable;
  }

  /** 편집 값을 유지하면서 현재 셀 위치에 맞춰 레이어를 배치합니다. */
  protected openCellLayer(layerElement: HTMLElement, cellElement: HTMLElement) {
    this.gridMain.openLayer(layerElement, () => {
      if (!cellElement.isConnected) return;
      const cellRect = getElementRect(cellElement);
      const containerRect = getElementRect(this.rendererContainer);
      Object.assign(layerElement.style, {
        top: `${cellRect.top - containerRect.top}px`,
        left: `${cellRect.left - containerRect.left}px`,
        width: `${cellRect.width}px`,
        height: `${cellRect.height}px`,
      });
    });
  }

  public abstract valid(value: any): ValidResult | boolean;

  /**
   * 값 얻기
   *
   @param {any} item row item
   * @returns {any} field value
   */
  public getValue(item: any, inputValue?: any) {
    return inputValue ?? item[this.field.name] ?? '';
  }

  /**
   * 그리드 keydown 을 편집 렌더러가 먼저 처리한다.
   *
   * @param {KeyboardEvent} _e keydown event
   * @returns {boolean} true 면 그리드 기본 키 동작(레이어 닫기·셀 이동)을 하지 않는다.
   */
  public handleKeydown(_e: KeyboardEvent): boolean {
    return false;
  }

  public completeEdit() {
    this.gridMain.setGridFocusIn();
  }

  /**
   * 값 셋팅
   *
   * @public
   @param {Event} e event object
   * @param {any} value row value
   */
  public setValue(e: Event, item: any, value: any, refresh = true) {
    if (!this.isCurrentItem(item)) return false;
    // 삭제 표시 행은 값을 바꾸지 않는다.
    if (isDeletedItem(item)) return false;
    if (!this.valid(value)) {
      return false;
    }

    if (this.changeEventCall(e, item, value)) {
      // 변경 콜백에서 행을 교체하거나 삭제했으면 이전 객체에 편집 이력을 남기지 않는다.
      if (!this.isCurrentItem(item)) return false;
      const result = this.gridMain.config().dataManager.setChangeValue(item, this.field, value);

      if (!result) {
        return false;
      }

      if (refresh) {
        // 데이터 변경후 그리드 리프레시
        this.gridMain.getBody().dataDraw('dataChange');
      }
    }
  }

  protected isCurrentItem(item: any): boolean {
    return item != null && this.gridMain.config().dataManager.getRowItem(item[ROW_FIELD.ID]) === item;
  }

  public changeEventCall(e: Event | null, item: any, value: any): boolean {
    const field = this.field;
    const fieldValue = value;

    if (field.editRenderer.change) {
      const changeInfo: any = {
        field,
        evt: e,
        item: merge({}, item),
        // oldValue: field.$value,
        value: fieldValue,
      };

      if (changeInfo.oldValue !== changeInfo.value && field.editRenderer.change.call(null, changeInfo) === false) {
        return false;
      }
    }

    return true;
  }

  public tooltip(element: HTMLElement, value: any) {
    if (this.enabledTooltip) {
      element.setAttribute('title', value);
    }
  }

  /**
   * 유효성 검증 html element
   * @returns div element
   */
  public getValidatorElement() {
    if (this.validatorElement) {
      return this.validatorElement;
    }

    const div = getLayerElement('div', `dg-validator-message ${FIELD_LAYER_CLASS}`, 'validator');

    this.validatorElement = div;

    this.rendererContainer.appendChild(div);

    return div;
  }

  /**
   * 유효성 메시지 보이기
   *
   * @param result 유효성 검증 결과
   * @param cellElement cell element
   * @returns
   */
  public showInvalidMessage(result: ValidResult, cellElement: HTMLElement) {
    if (!this.gridMain.config().isOpenLayer) return true;

    const message = this.language.validMessage(this.field, result);

    if (message.length > 0) {
      const element = this.getValidatorElement();
      element.textContent = message[0];

      const style = element.style;
      this.gridMain.openLayer(element, () => {
        if (!cellElement.isConnected) return;
        const cellRect = getElementRect(cellElement);
        const containerRect = getElementRect(this.rendererContainer);
        style.top = `${cellRect.top - containerRect.top - element.offsetHeight}px`;
        style.left = `${cellRect.left - containerRect.left}px`;
      });

      return true;
    }

    return false;
  }

  public supportsEdit() {
    return true;
  }

  public destroy(): void {
    this.validatorElement?.remove();
  }
}
