import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { RefOptionValue } from '@/types/RefValue';
import type { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import type { GridMain } from '@/view/GridMain';
import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { viewRendererClickEvent } from '@/event/renderEvents';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { selectCellOnInteraction } from '@/selection/selectCellOnInteraction';
import { isMultipleSelectionMode } from '@/util/gridUtils';

/**
 * button renderer
 * @class ButtonRenderer
 * @typedef {ButtonRenderer}
 * @extends {ViewCellRenderer}
 */
export class ButtonRenderer extends ViewCellRenderer {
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
    let btnElement = element.firstElementChild as HTMLElement | null;

    // 최초 렌더링 시만 생성
    if (!btnElement) {
      btnElement = document.createElement('span');
      btnElement.className = 'dg-cell-content';
      element.appendChild(btnElement);
      if (!measuring) this.initEvent(btnElement);
    }

    const item = cellInfo.item;
    const value = this.getValue(item);
    const refValue = this.getRefValue(value, item) as RefOptionValue;

    if (this.applyRendererRefState(btnElement, refValue) === false) {
      return;
    }

    let buttonLabel;
    if (refValue) {
      buttonLabel = refValue?.label ?? refValue;
    } else {
      buttonLabel = value;
    }

    // 값이 바뀌었을 때만 갱신
    if (btnElement.textContent !== buttonLabel) {
      btnElement.textContent = buttonLabel;
    }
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

  public alignStyle(): string {
    return TEXT_ALIGN_STYLE.center;
  }

  public supportsEdit() {
    return false;
  }
}
