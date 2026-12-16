import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { RefOptionValue } from '@/types/RefValue';
import type { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import type { GridMain } from '@/view/GridMain';
import { viewRendererClickEvent } from '@/event/renderEvents';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { selectCellOnInteraction } from '@/selection/selectCellOnInteraction';
import { isMultipleSelectionMode } from '@/util/gridUtils';
import { isSafeUrl } from '@/util/utils';

/**
 * link renderer
 *
 * @class LinkRenderer
 * @typedef {LinkRenderer}
 * @extends {ViewCellRenderer}
 */
export class LinkRenderer extends ViewCellRenderer {
  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number {
    return this.measureDomContent(
      item,
      rowIndex,
      (element) => {
        this.renderContent(
          { item, rowIndex, viewItem: cfg.dataManager.getViewItems()[rowIndex] } as CellInfo,
          element,
          true,
        );
      },
      measurement,
    );
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    this.renderContent(cellInfo, element, false);
  }

  private renderContent(cellInfo: CellInfo, element: HTMLElement, measuring: boolean): void {
    const item = cellInfo.item;
    const value = this.getValue(item);
    const refValue = this.getRefValue(value, item) as RefOptionValue;

    let aElement = element.firstElementChild as HTMLAnchorElement | null;

    // 처음 생성 시
    if (!aElement) {
      aElement = document.createElement('a');
      aElement.className = 'dg-cell-content';
      element.appendChild(aElement);
      if (!measuring) this.initEvent(aElement);
    }

    aElement.href = 'javascript:void(0);';

    const href = refValue?.href ?? value;
    const target = refValue?.target ?? '_blank';
    const label = refValue?.label ?? value;

    if (this.applyRendererRefState(aElement, refValue) === false) {
      return;
    }

    if (!this.isClick && refValue) {
      // javascript: 등 허용되지 않은 스킴은 기본 href 를 유지합니다.
      if (typeof href === 'string' && isSafeUrl(href)) aElement.href = href;
      aElement.target = target;
      aElement.rel = 'noopener noreferrer';
    } else {
      aElement.removeAttribute('target');
    }

    aElement.textContent = label;
    this.tooltip(aElement, label);
  }

  initEvent(contentElement: HTMLElement) {
    viewRendererClickEvent(this.gridMain.config(), contentElement, this, (event, cellElement, cellInfo) => {
      const mode = this.gridMain.options().selectionMode;
      if (mode === 'none') return;
      this.gridMain.config().searchMatchInfo.rowIndex = cellInfo.rowIndex;
      selectCellOnInteraction(this.gridMain, event, cellInfo, isMultipleSelectionMode(mode), mode, cellElement);
      // 렌더러 클릭은 드래그 세션을 시작하지 않는다.
      this.gridMain.config().selection.isMouseDown = false;
    });
  }
}
