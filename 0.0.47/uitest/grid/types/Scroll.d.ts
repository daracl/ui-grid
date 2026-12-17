import type { ScrollDirectionX, ScrollDirectionY } from '../constants.js';

export type ScrollMoveOptions = {
  position?: number;
  direction?: ScrollDirectionY | ScrollDirectionX;
  drawFlag?: boolean;
  speed?: number;
  rowIdx?: number;
  colIdx?: number;
};
