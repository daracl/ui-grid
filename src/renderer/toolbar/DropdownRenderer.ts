import type { ResolvedToolbarFieldItem } from '@/types/Toolbar';
import type { ValidResult } from '@/types/ValidResult';
import type { GridMain } from '@/view/GridMain';
import { ALL_SELECT_VALUE, FIELD_LAYER_CLASS } from '@/constants';
import { createHTMLElement, getElementRect, getLayerElement, innerLayerPosition } from '@/util/domUtils';
import { eventCodeValue, isEnter, isEsc, isSpacebar, stopPreventCancel } from '@/util/eventUtils';
import { getListItemValue, valuesLabelKey, valuesValueKey } from '@/util/gridUtils';
import {
  bindHideOnBlur,
  getDropdownMoveIndex,
  getLabelsByValue,
  normalizeChoiceOptions,
  setDropdownActiveItem,
  uniqueListItem,
  updateDropdownSelection,
  updateSelectValues,
} from '@/util/rendererUtils';
import { arrayEquals, isArray, isFunction, replaceXss, stringSplit } from '@/util/utils';
import { ToolBarRenderer } from '../ToolBarRenderer';

/**
 * dropdown renderer
 *
 * @class DropdownRenderer
 * @typedef {DropdownRenderer}
 * @extends {ToolBarRenderer}
 */
export class DropdownRenderer extends ToolBarRenderer {
  private dropdownElement: HTMLElement;
  private selectLabelElement: HTMLElement;
  private readonly labelKey: string;
  private readonly valueKey: string;
  private readonly isMultiple: boolean;
  private readonly valueDelimiter: string;
  private valueLabelMap: Map<string, any>;

  private listItems: any[] = [];

  private selectValues: string[];

  private readonly required: boolean;

  private readonly useIncludeAllOption: boolean;

  /** 키보드로 가리키는 목록 index(-1: 없음) */
  private activeIndex = -1;

  constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain) {
    super(field, gridMain);

    const rendererInfo = this.field.renderer;
    this.labelKey = valuesLabelKey(rendererInfo);
    this.valueKey = valuesValueKey(rendererInfo);

    if (rendererInfo?.listItem) {
      this.isMultiple = rendererInfo.listItem?.multiple ?? false;
      this.valueDelimiter = rendererInfo.listItem?.delimiter ?? ',';

      this.getListItems();
    } else {
      this.valueDelimiter = ',';
      this.isMultiple = false;
      this.valueLabelMap = new Map<string, any>();
    }
    this.required = rendererInfo.required ?? false;
    this.selectValues = [];
    this.useIncludeAllOption = this.isMultiple && (this.field.renderer.listItem?.includeAllOption ?? false);
  }

  getListItems() {
    const rendererInfo = this.field.renderer;
    const list = rendererInfo.listItem?.list;

    const renderDropdown = (items: any[]) => {
      const { list, map } = normalizeChoiceOptions(items, this.labelKey, this.valueKey);
      this.listItems = uniqueListItem(list, this.valueKey);
      this.valueLabelMap = map;
    };

    if (Array.isArray(list)) {
      renderDropdown(list);
    } else if (isFunction(list)) {
      list({ init: true, values: this.getToolbarValues() }, renderDropdown);
    }
  }

  public render(element: HTMLElement): void {
    const controlElement = this.getControlElement(element);

    const buttonElement = document.createElement('button');
    buttonElement.className = this.getRendererClassName('dg-dropdown-button');

    const text = createHTMLElement('div', 'dg-dropdown-label');
    const icon = createHTMLElement('div', 'dg-dropdown-icon');

    buttonElement.appendChild(text);
    buttonElement.appendChild(icon);

    controlElement.appendChild(buttonElement);
    this.selectLabelElement = text;

    const dropdownElement = getLayerElement('div', `dg-dropdown-menu dg-toolbar ${FIELD_LAYER_CLASS}`, this.field.$uid);
    this.rendererContainer.appendChild(dropdownElement);
    this.dropdownElement = dropdownElement;

    this.initEvent(buttonElement);

    this.setValue(stringSplit(this.field.defaultValue || '', this.valueDelimiter));
  }

  initEvent(buttonElement: HTMLElement) {
    const { eventManager } = this.gridMain.config();

    eventManager.on({ el: buttonElement, type: 'click' }, (e: UIEvent) => {
      this.click(e, buttonElement);

      this.editRender(buttonElement);
    });

    eventManager.on({ el: this.dropdownElement, type: 'click', selector: '.dg-dropdown-item' }, (e: UIEvent) => {
      const target = e.target as HTMLElement;
      const addItemIndex = Number(target.dataset.index || '0');

      if (target.classList.contains('disabled')) {
        return;
      }

      this.setActiveIndex(addItemIndex, false);
      this.selectItem(addItemIndex);
    });

    // 목록이 열리면 포커스가 목록 요소에 있으므로 목록에서 직접 키를 받는다.
    eventManager.on({ el: this.dropdownElement, type: 'keydown' }, (e: KeyboardEvent) => {
      if (this.handleKeydown(e, buttonElement)) {
        stopPreventCancel(e);
      }
    });
  }

  /**
   * 목록 항목 선택
   *
   * @param {number} itemIndex 선택할 목록 index
   */
  private selectItem(itemIndex: number) {
    const { valueKey, isMultiple, required } = this;
    const selectItem = this.listItems[itemIndex];

    if (!selectItem || selectItem.disabled) return;

    const enabledValues = this.listItems.filter((item) => !item.disabled).map((item) => item[valueKey]);

    const selectValues = updateSelectValues(this.selectValues, selectItem[valueKey], isMultiple, enabledValues, required);

    if (!arrayEquals(this.selectValues, selectValues)) {
      this.setValue(selectValues);
    }

    if (!isMultiple) {
      this.dropdownElement.style.display = 'none';
    }
  }

  /**
   * 방향키로 항목을 이동하고 Enter·Space 로 선택, Esc 로 닫는다.
   *
   * @param {KeyboardEvent} e keydown event
   * @param {HTMLElement} buttonElement 목록을 연 버튼. 키보드로 닫으면 포커스를 돌려준다.
   * @returns {boolean} 키를 처리했으면 true
   */
  private handleKeydown(e: KeyboardEvent, buttonElement: HTMLElement): boolean {
    if (e.ctrlKey || e.altKey || e.metaKey) return false;

    if (isEsc(e)) {
      this.dropdownElement.style.display = 'none';
      buttonElement.focus();
      return true;
    }

    const moveIndex = getDropdownMoveIndex(this.listItems, this.activeIndex, eventCodeValue(e));

    if (moveIndex !== null) {
      this.setActiveIndex(moveIndex);
      return true;
    }

    if (isEnter(e) || isSpacebar(e)) {
      if (this.activeIndex > -1) {
        this.selectItem(this.activeIndex);

        // 단일 선택은 목록이 닫히므로 포커스를 버튼으로 돌려준다.
        if (!this.isMultiple) buttonElement.focus();
      }

      return true;
    }

    return false;
  }

  /**
   * 키보드 활성 항목 표시
   *
   * @param {number} index 목록 index(-1: 활성 항목 없음)
   * @param {boolean} [scroll=true] 활성 항목이 보이도록 목록을 스크롤할지 여부
   */
  private setActiveIndex(index: number, scroll = true) {
    this.activeIndex = index;

    setDropdownActiveItem(this.dropdownElement, index, scroll);
  }

  public valid(_value: any): ValidResult | boolean {
    return true;
  }

  private editRender(buttonElement: HTMLElement) {
    const layerId = this.field.$uid;

    const cfg = this.gridMain.config();

    cfg.activeComponent = layerId;

    this.getListItems();

    const list = this.listItems;

    if (this.useIncludeAllOption && list.filter((item) => item[this.valueKey] === ALL_SELECT_VALUE).length < 1) {
      const allItem: any = {};
      allItem[this.valueKey] = ALL_SELECT_VALUE;
      allItem[this.labelKey] = this.language.getMessage('select.all');
      list.unshift(allItem);
    }

    const dropdownElement = this.dropdownElement;

    dropdownElement.innerHTML = this.dropdownMenuTemplate(list);

    this.setValue(this.selectValues);
    this.openMenu(buttonElement, dropdownElement);

    // 키보드 이동 시작 위치는 현재 선택된 첫 항목이다.
    const selectValues = this.selectValues.map(String);

    this.setActiveIndex(
      list.findIndex((item) => !item.disabled && selectValues.includes(String(item[this.valueKey]))),
    );
  }

  /**
   * dropdown list open
   *
   * @private
   * @param {HTMLElement} buttonElement cell element
   * @param {HTMLElement} dropdownElement dropdown element
   */
  private openMenu(buttonElement: HTMLElement, dropdownElement: HTMLElement) {
    const elementRect = getElementRect(buttonElement);

    const menuStyle = dropdownElement.style;

    menuStyle.height = 'auto';
    this.gridMain.openLayer(dropdownElement);
    menuStyle.width = `${elementRect.width}px`;

    const openPosition = innerLayerPosition(this.rendererContainer, buttonElement, dropdownElement);

    menuStyle.top = `${openPosition.top}px`;
    menuStyle.left = `${openPosition.left}px`;
    menuStyle.height = `${openPosition.height}px`;

    bindHideOnBlur(dropdownElement, this.gridMain.config().eventManager);
  }

  public setValue(value: string | string[]) {
    const values = getListItemValue(value, this.valueDelimiter);

    const listItems = this.listItems;

    const valueKey = this.valueKey;

    let isAll = false;
    if (this.useIncludeAllOption) {
      if (values.includes(ALL_SELECT_VALUE)) {
        isAll = true;
      }
    }

    this.selectValues = values;
    this.selectLabelElement.textContent = getLabelsByValue(values, this.valueDelimiter, this.valueLabelMap).join(
      this.valueDelimiter,
    );

    this.changeValue(values);

    if (!this.dropdownElement) {
      return;
    }

    updateDropdownSelection(this.dropdownElement, listItems, values, valueKey, isAll);
  }

  private dropdownMenuTemplate<T extends Record<string, unknown>>(list: T[]): string {
    if (!isArray(list) || list.length === 0) return '';

    const { valueKey, labelKey } = this;
    const html: string[] = [];

    for (let i = 0; i < list.length; i++) {
      const item = list[i];

      let className = 'dg-dropdown-item';

      if (item.disabled) {
        className += ' disabled';
      }

      if (item[valueKey] === ALL_SELECT_VALUE) {
        className += ' dg-all';
      }

      const labelValue = item[labelKey] ?? '';
      html.push(`<div data-index="${i}" class="${className}">${replaceXss(String(labelValue))}</div>`);
    }

    return html.join('');
  }

  public getValue() {
    return this.isMultiple ? this.selectValues : this.selectValues[0];
  }
}
