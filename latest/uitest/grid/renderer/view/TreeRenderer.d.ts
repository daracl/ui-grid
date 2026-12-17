import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { ColumnWidthMeasurement } from '../../util/ColumnWidthMeasurement.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * tree renderer
 *
 * @typedef {TreeRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class TreeRenderer extends ViewCellRenderer {
    private readonly treeNodeIconClass;
    private readonly iconState;
    private readonly treeDataManager;
    constructor(field: FieldItem, gridMain: GridMain);
    /**
     * 트리 노드를 렌더링합니다.
     * @param cellInfo 셀 정보
     * @param element 셀 엘리먼트
     */
    measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number;
    render(cellInfo: CellInfo, element: HTMLElement): void;
    private renderContent;
    initExpanderEvent(expander: HTMLSpanElement): void;
    private toggle;
    bindEvents(eventType: string, cellInfo: CellInfo, _element: HTMLElement): boolean;
    alignStyle(): "dg-text-al";
    supportsEdit(): boolean;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
