import type { CellInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { ValidResult } from '@/types/ValidResult';
import type { GridMain } from '@/view/GridMain';
import { ALL_SELECT_VALUE, FIELD_LAYER_CLASS } from '@/constants';
import { EditCellRenderer } from '@/renderer/EditCellRenderer';
import { getElementRect, getLayerElement, innerLayerPosition } from '@/util/domUtils';
import { eventCodeValue, isEnter, isSpacebar } from '@/util/eventUtils';
import { getListItemValue, valuesLabelKey, valuesValueKey } from '@/util/gridUtils';
import {
  getDropdownMoveIndex,
  normalizeChoiceOptions,
  setDropdownActiveItem,
  uniqueListItem,
  updateDropdownSelection,
  updateSelectValues,
} from '@/util/rendererUtils';
import { getRendererVariantClass } from '@/util/styleUtils';
import { isArray, isFunction, replaceXss } from '@/util/utils';

/**
 * dropdown edit renderer
 *
 * @class DropdownEditRenderer
 * @typedef {DropdownEditRenderer}
 * @extends {EditCellRenderer}
 */
export class DropdownEditRenderer extends EditCellRenderer {
  private dropdownElement: HTMLElement;
  private currentEditRow: number;
  private readonly labelKey: string;
  private readonly valueKey: string;
  private readonly isMultiple: boolean;
  private readonly valueDelimiter: string;

  private listItems: any[] = [];

  private readonly useIncludeAllOption: boolean;
  private readonly required: boolean;

  private currentCellInfo: CellInfo;

  /** 키보드로 가리키는 목록 index(-1: 없음) */
  private activeIndex = -1;

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);

    const rendererInfo = this.field.editRenderer;
    this.labelKey = valuesLabelKey(rendererInfo);
    this.valueKey = valuesValueKey(rendererInfo);

    if (rendererInfo?.listItem) {
      this.isMultiple = rendererInfo.listItem?.multiple ?? false;
      this.valueDelimiter = rendererInfo.listItem?.delimiter ?? ',';
    } else {
      this.valueDelimiter = ',';
      this.isMultiple = false;
    }
    this.required = this.field.editRenderer.required ?? false;
    this.useIncludeAllOption = this.isMultiple && (rendererInfo.listItem?.includeAllOption ?? true);
  }

  public valid(_value: any): ValidResult | boolean {
    return true;
  }

  public render(cellInfo: CellInfo, cellElement: HTMLElement): void {
    if (this.currentEditRow === cellInfo.rowIndex) {
      if (window.getComputedStyle(this.dropdownElement).display === 'block') {
        this.dropdownElement.style.display = 'none';
        return;
      }
    }

    this.currentCellInfo = cellInfo;

    const colIdx = String(cellInfo.c);

    this.gridMain.config().activeComponent = colIdx;

    this.currentEditRow = cellInfo.rowIndex;

    const eventElement = cellElement.querySelector('.dg-cell-renderer') as HTMLElement;

    let dropdownElement = this.dropdownElement;
    if (!dropdownElement) {
      const variantClass = getRendererVariantClass(this.field.editRenderer);
      dropdownElement = getLayerElement('div', `dg-dropdown-menu ${FIELD_LAYER_CLASS} ${variantClass}`, colIdx);

      this.rendererContainer.appendChild(dropdownElement);
      this.dropdownElement = dropdownElement;

      this.initDropdownEvt();
    }
    const rendererInfo = this.field.editRenderer;
    const list = rendererInfo.listItem?.list;

    const { labelKey, valueKey } = this;

    const renderDropdown = (items: any[]) => {
      const { list } = normalizeChoiceOptions(items, labelKey, valueKey);
      const listItems = uniqueListItem(list, valueKey);

      this.listItems = listItems;

      if (this.useIncludeAllOption && listItems.filter((item) => item[valueKey] === ALL_SELECT_VALUE).length < 1) {
        const allItem: any = {};
        allItem[this.valueKey] = ALL_SELECT_VALUE;
        allItem[this.labelKey] = this.language.getMessage('select.all');
        listItems.unshift(allItem);
      }

      dropdownElement.innerHTML = this.dropdownMenuTemplate(listItems);
      this.openMenu(dropdownElement, eventElement);

      const currentValue = this.getValue(cellInfo.item, cellInfo.inputValue);

      this.setDropItemCheck(currentValue);

      // 키보드 이동 시작 위치는 현재 선택된 첫 항목이다.
      const currentValues = getListItemValue(currentValue, this.valueDelimiter).map(String);

      this.setActiveIndex(
        listItems.findIndex((item) => !item.disabled && currentValues.includes(String(item[valueKey]))),
      );
    };

    if (Array.isArray(list)) {
      renderDropdown(list);
    } else if (isFunction(list)) {
      list(cellInfo, renderDropdown);
    }
  }

  initDropdownEvt() {
    const cfg = this.gridMain.config();
    const dropdownElement = this.dropdownElement;

    cfg.eventManager.on({ el: dropdownElement, type: 'click', selector: '.dg-dropdown-item' }, (e: UIEvent) => {
      const target = e.target as HTMLElement;

      const addItemIndex = Number(target.dataset.index || '0');

      if (target.classList.contains('disabled')) {
        return;
      }

      this.setActiveIndex(addItemIndex, false);
      this.selectItem(e, addItemIndex);
    });
  }

  /**
   * 목록 항목 선택
   *
   * @param {Event} e event
   * @param {number} itemIndex 선택할 목록 index
   */
  private selectItem(e: Event, itemIndex: number) {
    const { valueKey, valueDelimiter, isMultiple, required } = this;
    const listItems = this.listItems;
    const cellInfo = this.currentCellInfo;
    const selectItem = listItems[itemIndex];

    if (!selectItem || selectItem.disabled) return;

    const enabledValues = listItems.filter((item) => !item.disabled).map((item) => item[valueKey]);

    const itemValue = this.getValue(cellInfo.item, cellInfo.inputValue);
    const currentValues: string[] = getListItemValue(itemValue, valueDelimiter);

    const selectValues = updateSelectValues(currentValues, selectItem[valueKey], isMultiple, enabledValues, required);

    this.setValue(e, cellInfo.item, selectValues.join(valueDelimiter));

    this.setDropItemCheck(selectValues);

    if (!isMultiple) {
      this.dropdownElement.style.display = 'none';
    }

    this.completeEdit();
  }

  /** 현재 선택 셀의 목록이 열려 있는지 여부 */
  private isOpen(): boolean {
    const dropdownElement = this.dropdownElement;

    if (!dropdownElement || dropdownElement.style.display === 'none' || !this.currentCellInfo) return false;

    const startCell = this.gridMain.config().selection.startCell;

    return startCell.startIdx === this.currentCellInfo.rowIndex && startCell.startCol === this.currentCellInfo.c;
  }

  /**
   * 목록이 열려 있을 때 방향키로 항목을 이동하고 Enter·Space 로 선택한다.
   *
   * @param {KeyboardEvent} e keydown event
   * @returns {boolean} 키를 처리했으면 true
   */
  public handleKeydown(e: KeyboardEvent): boolean {
    if (e.ctrlKey || e.altKey || e.metaKey || !this.isOpen()) return false;

    // 비동기 목록이 아직 오지 않았으면 처리하지 않는다.
    if (this.listItems.length < 1) return false;

    const moveIndex = getDropdownMoveIndex(this.listItems, this.activeIndex, eventCodeValue(e));

    if (moveIndex !== null) {
      this.setActiveIndex(moveIndex);
      return true;
    }

    if ((isEnter(e) || isSpacebar(e)) && this.activeIndex > -1) {
      this.selectItem(e, this.activeIndex);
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

  /**
   * dropdown list open
   *
   * @private
   @param {HTMLElement} eventElement 이벤트가 발생한 element
   * @param {HTMLElement} dropdownElement dropdown element
   */
  private openMenu(dropdownElement: HTMLElement, eventElement: HTMLElement) {
    const menuStyle = dropdownElement.style;
    this.gridMain.openLayer(dropdownElement, () => {
      if (!eventElement.isConnected) return;
      menuStyle.height = 'auto';
      menuStyle.width = `${getElementRect(eventElement).width}px`;
      const position = innerLayerPosition(this.rendererContainer, eventElement, dropdownElement);
      menuStyle.top = `${position.top}px`;
      menuStyle.left = `${position.left}px`;
      menuStyle.height = `${position.height}px`;
    });

    // bindHideOnBlur(dropdownElement, this.gridMain.config().eventManager);
  }

  public setDropItemCheck(value: string | string[] = '') {
    const values = getListItemValue(value, this.valueDelimiter);

    let isAll = false;
    if (this.useIncludeAllOption) {
      if (values.includes(ALL_SELECT_VALUE)) {
        isAll = true;
      }
    }

    updateDropdownSelection(this.dropdownElement, this.listItems, values, this.valueKey, isAll);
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

  public destroy(): void {
    this.dropdownElement?.remove();
    this.listItems = [];
    super.destroy();
  }
}
