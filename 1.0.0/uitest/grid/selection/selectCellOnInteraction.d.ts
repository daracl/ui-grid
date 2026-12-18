import type { CellInfo } from '../types/GridConfig.js';
import type { GridMain } from '../view/GridMain.js';
/** 일반 셀과 렌더러의 선택 규칙을 공유한다. */
export declare function selectCellOnInteraction(gridMain: GridMain, e: Event, cellInfo: CellInfo, multipleFlag: boolean, selectionMode: string, cellElement: HTMLElement): void;
