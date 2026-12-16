import type { Header } from '../view/main/header/Header';
import type { GridMain } from '@/view/GridMain';
import type { Body } from '@/view/main/body/Body';

export interface PointerContext {
  gridMain: GridMain;
  body?: Body;
  header?: Header;
}
