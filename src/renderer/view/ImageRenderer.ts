import type { FieldItem } from '@t/GridField';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import type { GridMain } from '@/view/GridMain';
import type { CellInfo, Config } from '@t/GridConfig';
import type { GridOptions } from '@/types/GridOptions';
import type { RefImgValue } from '@/types/RefValue';
import { isSafeUrl } from '@/util/utils';
/**
 * image renderer
 *
 * @class ImageRenderer
 * @typedef {ImageRenderer}
 * @extends {ViewCellRenderer}
 */
export class ImageRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const item = cellInfo.item;
    const value = this.getValue(item);
    const refValue = this.getRefValue(value, item) as RefImgValue;
    const labelText = refValue?.label ?? null;
    const src = refValue?.src ?? value;
    const alt = refValue?.alt ?? '';

    // 캐싱된 요소 재사용
    let img = element.querySelector('img.dg-cell-content') as HTMLImageElement;
    let label = element.querySelector('span.dg-cell-content-label') as HTMLSpanElement;

    // img 없으면 새로 생성
    if (!img) {
      img = document.createElement('img');
      img.className = 'dg-cell-content';
      element.appendChild(img);
    }

    // 이미지 속성 변경이 필요한 경우만 변경. 허용되지 않은 스킴(javascript: 등)은 이미지를 비운다.
    if (typeof src === 'string' && isSafeUrl(src)) {
      if (img.src !== src) img.src = src;
    } else if (img.getAttribute('src')) {
      img.removeAttribute('src');
    }
    if (alt && img.alt !== alt) img.alt = alt;

    // label이 필요한 경우
    if (labelText) {
      if (!label) {
        label = document.createElement('span');
        label.className = 'dg-cell-content-label';
        element.appendChild(label);
      }

      if (label.textContent !== labelText) {
        label.textContent = labelText;

        this.tooltip(element, labelText);
      }
    } else if (label) {
      // 필요 없는 label은 제거
      label.remove();
      this.tooltip(element, '');
    }
  }

  public getMinWidth(_cfg: Config, _opts: GridOptions) {
    return 60;
  }
}
