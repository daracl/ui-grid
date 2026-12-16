import type { CellInfo, HeaderCellInfo } from '@/types/GridConfig';
import type { BasePointerHandler } from '@/event/PointerHandler';
import type { ClickManager } from './ClickManager';

export interface PointerPosition {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
}

export type PointerState = 'IDLE' | 'PRESSED' | 'DRAGGING';

export interface PointerSession {
  state?: PointerState;
  event: Event;
  startPos: PointerPosition;
  currentPos: PointerPosition;
  startTime: number;
  lastClickTime: number;
  clickManager: ClickManager;

  handler?: BasePointerHandler;
  cellInfo?: CellInfo | HeaderCellInfo;
  cellEl?: HTMLElement;
}
