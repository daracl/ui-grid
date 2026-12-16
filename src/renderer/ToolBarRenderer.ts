import type { Config } from '@t/GridConfig';
import type { OptionCallback } from '@/types/Common';
import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import type { GridMain } from '@/view/GridMain';
import { createHTMLElement } from '@/util/domUtils';
import { getRendererVariantClass, resolveClassName } from '@/util/styleUtils';
import { isFunction } from '@/util/utils';

/**
 *
 */
export abstract class ToolBarRenderer {
  protected isClick = false;
  protected readonly cfg: Config;

  protected field;
  protected fieldName;
  protected gridMain;
  protected language;

  protected fieldElement: HTMLElement;

  private enabledView = true;

  protected readonly rendererContainer: HTMLElement;

  private validatorElement: HTMLElement;

  private isInit = false;

  private beforeValue: any;

  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    this.field = field;
    this.fieldName = field.name;
    this.gridMain = gridMain;
    this.language = this.gridMain.i18n();
    this.cfg = this.gridMain.config();

    this.isClick = isFunction(this.field.click);

    this.rendererContainer = this.gridMain.getRendererLayerElement();
  }

  /**
   * event class
   *
   * @public
   * @param {string} addClass
   * @returns {string}
   */
  public getRendererClassName(addClass: string) {
    const rendererVariant = getRendererVariantClass(this.field.renderer);

    let className = addClass;
    if (rendererVariant) {
      className = `${addClass} ${rendererVariant}`;
    }

    const classNames = resolveClassName(this.field.rendererClassName);

    if (classNames.length < 1) {
      return className;
    }

    return `${className} ${classNames.join(' ')}`;
  }

  /**
   * view render
   *
   * @public
   * @abstract
   * @param {HTMLElement} element cell element
   */
  public abstract render(element: HTMLElement): void;

  public afterRender() {
    this.isInit = true;
  }

  protected textRender(element: HTMLElement, type: string): HTMLInputElement {
    const attr = {
      type,
      autocomplete: 'off',
      placeholder: this.field.placeholder ?? '',
    };
    const editElement = createHTMLElement(
      'input',
      this.getRendererClassName(`dg-edit-${type}`),
      attr,
    ) as HTMLInputElement;

    editElement.value = this.field.defaultValue ?? '';

    element.appendChild(editElement);

    return editElement;
  }

  initTextEvt(contentElement: HTMLInputElement) {
    const cfg = this.gridMain.config();
    cfg.eventManager.on({ el: contentElement, type: 'input' }, (_e: UIEvent) => {
      this.changeValue(this.getValue());
    });

    cfg.eventManager.on({ el: contentElement, type: 'keydown' }, (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.search(e);
      }
    });
  }

  /**
   * cell click event
   * @param e click event object
   * @param eventElement  event element
   */
  public click(e: Event, eventElement: HTMLElement) {
    if (this.isClick) {
      this.field.click?.call(null, { evt: e, field: this.field, element: eventElement });
    }
  }

  public changeValue(newValue: any) {
    // eslint-disable-next-line eqeqeq -- 1 과 '1' 처럼 타입만 다른 값은 변경으로 보지 않는다
    if (this.beforeValue == newValue) return;

    this.beforeValue = newValue;
    if (!this.isInit) return;

    if (this.field.change) {
      const toolbarValues = this.gridMain.getToolbarValues();
      this.field.change.call(null, {
        field: this.field,
        value: newValue,
        values: toolbarValues,
      });
    }

    if (!this.isSearchInput()) this.gridMain.searchByToolbar('change');

    this.gridMain.getToolbar().refreshConditionFields();
  }

  public search(e: Event) {
    if (this.field.search) {
      const toolbarValues = this.gridMain.getToolbarValues();
      const result = this.field.search.call(null, {
        evt: e,
        field: this.field,
        values: toolbarValues,
      });
      if (result === false) return;
    }

    this.gridMain.searchByToolbar('search');
  }

  /** 입력 중 값이 바뀌는 검색어 필드인지 여부. change 트리거에서 제외한다. */
  protected isSearchInput(): boolean {
    return false;
  }

  public getToolbarValues() {
    if (!this.isInit) return {};
    return this.gridMain.getToolbarValues();
  }

  public getControlElement(fieldElement: HTMLElement): HTMLElement {
    return fieldElement.querySelector('.dg-control') as HTMLElement;
  }

  public abstract setValue(values: any): void;

  public abstract getValue(): any;

  public supportsEdit() {
    return true;
  }

  public isEnabledView() {
    return this.enabledView;
  }

  private getFieldElement() {
    if (!this.fieldElement) {
      this.fieldElement = this.gridMain
        .getToolbar()
        .getToolbarElement()
        .querySelector(`[data-uid="${this.field.$uid}"]`) as HTMLElement;
    }
    return this.fieldElement;
  }

  public show() {
    this.enabledView = true;
    this.getFieldElement().classList.remove('dg-hide');
  }

  public hide() {
    this.enabledView = false;
    this.getFieldElement().classList.add('dg-hide');
  }

  public setDisabled(disabled: boolean) {
    this.getFieldElement().classList.toggle('dg-disabled', disabled);
  }

  public refreshCondition() {
    this.isVisible() ? this.show() : this.hide();
    this.setDisabled(this.isDisabled());
  }

  protected evaluateCondition(condition: boolean | OptionCallback | undefined, defaultValue: boolean): boolean {
    if (condition === undefined) {
      return defaultValue;
    }

    if (typeof condition === 'function') {
      return condition({
        field: this.field,
        values: this.gridMain.getToolbarValues(),
      });
    }

    return condition;
  }

  private isVisible(): boolean {
    return this.evaluateCondition(this.field.condition?.visible, true);
  }

  private isDisabled(): boolean {
    return this.evaluateCondition(this.field.condition?.disabled, false);
  }
}
