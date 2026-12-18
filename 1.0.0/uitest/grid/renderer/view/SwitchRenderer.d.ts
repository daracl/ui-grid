import type { CellInfo, Config } from '../../types/GridConfig.js';
import type { FieldItem } from '../../types/GridField.js';
import type { GridOptions } from '../../types/GridOptions.js';
import type { GridMain } from '../../view/GridMain.js';
import { ViewCellRenderer } from '../ViewCellRenderer.js';
/**
 * 보기 전용 switch renderer.
 * 편집용 switch 와 같은 모양으로 그리지만 클릭해도 값이 바뀌지 않는다.
 *
 * @class SwitchRenderer
 * @typedef {SwitchRenderer}
 * @extends {ViewCellRenderer}
 */
export declare class SwitchRenderer extends ViewCellRenderer {
    private readonly trueValue;
    private readonly falseValue;
    private readonly showLabel;
    constructor(field: FieldItem, gridMain: GridMain);
    render(cellInfo: CellInfo, element: HTMLElement): void;
    isReadOnly(): boolean;
    alignStyle(): string;
    getMinWidth(_cfg: Config, _opts: GridOptions): number;
}
