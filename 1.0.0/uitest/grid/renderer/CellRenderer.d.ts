import type { FieldItem } from '../types/GridField.js';
import type { CellInfo, Config } from '../types/GridConfig.js';
import type { GridOptions } from '../types/GridOptions.js';
import type { ColumnWidthMeasurement } from '../util/ColumnWidthMeasurement.js';
import type { GridMain } from '../view/GridMain.js';
export declare abstract class CellRenderer {
    protected field: FieldItem;
    protected fieldName: string;
    protected gridMain: GridMain;
    protected language: import("../util/Language").Language;
    protected readonly enabledTooltip: boolean;
    constructor(field: FieldItem, gridMain: GridMain);
    /**
     * 편집 기능을 지원하는지 여부
     *
     * @returns {boolean}
     */
    abstract supportsEdit(): boolean;
    /**
     * view render
     *
     * @param {HTMLElement} element td element
     @param {CellInfo} cellInfo cell info
     */
    abstract render(cellInfo: CellInfo, element: HTMLElement): void;
    abstract tooltip(element: HTMLElement, value: any): void;
    abstract getValue(rowItem: any, initValue?: any): any;
    getClosestCellElement(target: HTMLElement): HTMLElement;
    supportsInteraction(): boolean;
    /**
     * 보기 전용 renderer 인지 여부.
     * true 이면 그리드가 편집 가능해도 이 필드는 편집하지 않는다.
     *
     * @returns {boolean}
     */
    isReadOnly(): boolean;
    /**
     * 그리드를 파괴할 때 호출된다. 그리드 바깥(document 등)에 만든 요소가 있으면 여기서 제거한다.
     */
    destroy(): void;
    bindEvents(_eventType: string, _cellInfo: CellInfo, _element: HTMLElement): boolean;
    /**
     *  값 정렬 스타일
     * @returns {string} align style
     */
    alignStyle(): string;
    /**
     *
     * @param cfg 설정
     * @param opts 옵션
     * @returns
     */
    getMinWidth(cfg: Config, opts: GridOptions): number;
    /** 자동 너비 계산에 필요한 셀 전체 너비를 반환한다. */
    measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number;
    applyRendererRefState(contentElement: HTMLElement, refValue: any): false | undefined;
}
