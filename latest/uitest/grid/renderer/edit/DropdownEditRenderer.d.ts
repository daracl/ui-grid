import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { ValidResult } from '../../types/ValidResult.js';
import type { GridMain } from '../../view/GridMain.js';
import { EditCellRenderer } from '../EditCellRenderer.js';
/**
 * dropdown edit renderer
 *
 * @class DropdownEditRenderer
 * @typedef {DropdownEditRenderer}
 * @extends {EditCellRenderer}
 */
export declare class DropdownEditRenderer extends EditCellRenderer {
    private dropdownElement;
    private currentEditRow;
    private readonly labelKey;
    private readonly valueKey;
    private readonly isMultiple;
    private readonly valueDelimiter;
    private listItems;
    private readonly useIncludeAllOption;
    private readonly required;
    private currentCellInfo;
    constructor(field: FieldItem, gridMain: GridMain);
    valid(_value: any): ValidResult | boolean;
    render(cellInfo: CellInfo, cellElement: HTMLElement): void;
    initDropdownEvt(): void;
    /**
     * dropdown list open
     *
     * @private
     @param {HTMLElement} eventElement 이벤트가 발생한 element
     * @param {HTMLElement} dropdownElement dropdown element
     */
    private openMenu;
    setDropItemCheck(value?: string | string[]): void;
    private dropdownMenuTemplate;
    destroy(): void;
}
