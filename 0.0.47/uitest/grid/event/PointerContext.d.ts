import type { Header } from '../view/main/header/Header';
import type { GridMain } from '../view/GridMain.js';
import type { Body } from '../view/main/body/Body.js';
export interface PointerContext {
    gridMain: GridMain;
    body?: Body;
    header?: Header;
}
