import type { CellInfo } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridMain } from '../../view/GridMain.js';
import { EditCellRenderer } from '../EditCellRenderer.js';
/**
 * text renderer
 *
 * @typedef {TextAbstractRenderer}
 * @extends {EditCellRenderer}
 */
export declare abstract class TextAbstractRenderer extends EditCellRenderer {
    protected editElement: HTMLInputElement;
    protected item: any;
    protected cellElement: HTMLElement;
    protected cellInfo: CellInfo;
    protected isShow: boolean;
    constructor(field: FieldItem, gridMain: GridMain);
    initEvt(editElement: HTMLElement, _item: any): void;
    getElementValue(): string;
    setValue(e: Event, item: any, value: any, refresh?: boolean): false | undefined;
    setChangeValue(e: Event, cancelFlag?: boolean): false | undefined;
    valid(value: string): any;
    protected textRender(cellInfo: CellInfo, element: HTMLElement, type: string): void;
    destroy(): void;
}
