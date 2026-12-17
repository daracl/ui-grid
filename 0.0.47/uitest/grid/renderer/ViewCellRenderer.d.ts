import type { CellInfo, Config } from '../types/GridConfig.js';
import type { FieldItem } from '../types/GridField.js';
import type { RefValue } from '../types/RefValue.js';
import type { ColumnWidthMeasurement } from '../util/ColumnWidthMeasurement.js';
import type { GridMain } from '../view/GridMain.js';
import { CellRenderer } from './CellRenderer';
export declare abstract class ViewCellRenderer extends CellRenderer {
    private readonly isRefFunction;
    private readonly isRefString;
    private readonly isVauleFunction;
    protected readonly refValue: any;
    protected isClick: boolean;
    protected readonly cfg: Config;
    constructor(field: FieldItem, gridMain: GridMain);
    /** 실제 그리드의 스타일 문맥에서 이벤트 없는 콘텐츠의 자연 너비를 측정한다. */
    protected measureDomContent(item: any, rowIndex: number, render: (element: HTMLElement) => void, measurement?: ColumnWidthMeasurement): number;
    getRefValue(value: any, rowItem?: any): RefValue;
    /**
     * 값 얻기
     * @param rowItem row item
     * @returns
     */
    getValue(rowItem: any): any;
    tooltip(element: HTMLElement, value: any): void;
    /**
     * cell click event
     * @param e click event object
     * @param eventElement  event element
     * @param cellInfo  cell info
     */
    click(e: Event, eventElement: HTMLElement, cellInfo: CellInfo): void;
    /**
     * 랜더러가 editor 랜더러 인지 여부
     *
     * @returns {boolean}
     */
    supportsEdit(): boolean;
    isClickEnabled(): boolean;
}
