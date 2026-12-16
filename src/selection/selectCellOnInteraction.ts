import type { CellInfo, Selection, SelectionRange } from '@/types/GridConfig';
import type { GridMain } from '@/view/GridMain';
import { ScrollDirectionXMap } from '@/constants';
import { isCtrlKey, isShiftKey } from '@/util/eventUtils';
import { isFixedLeftPostion, isFixedRightPostion, isRowSelectionMode } from '@/util/gridUtils';

/** 일반 셀과 렌더러의 선택 규칙을 공유한다. */
export function selectCellOnInteraction(
  gridMain: GridMain,
  e: Event,
  cellInfo: CellInfo,
  multipleFlag: boolean,
  selectionMode: string,
  cellElement: HTMLElement,
) {
  const cfg = gridMain.config();
  const selectionInfo = gridMain.selectionInfo;

  if (!(cellInfo.field.renderer.type === 'dropdown' && cellInfo.c === +cfg.activeComponent)) {
    gridMain.hideLayer();
  }

  const rowIndex = cellInfo.rowIndex,
    cellIdx = cellInfo.c;

  if (!isFixedLeftPostion(cfg, cellIdx) && !isFixedRightPostion(cfg, cellIdx)) {
    if (cellIdx < cfg.scroll.insideStartCol) {
      gridMain.getScroll().moveHorizontalScroll({ direction: ScrollDirectionXMap.LEFT, colIdx: cellIdx });
    } else if (cellIdx > cfg.scroll.insideEndCol) {
      gridMain.getScroll().moveHorizontalScroll({ direction: ScrollDirectionXMap.RIGHT, colIdx: cellIdx });
    }
  }

  const keyMode = (isShiftKey(e) ? 2 : 0) + (isCtrlKey(e) ? 1 : 0);

  const selectRangeInfo = selectionInfo.getSelectionModeColInfo(
    selectionMode,
    cellIdx,
    cfg,
    cellElement,
    multipleFlag && keyMode === 2,
  );

  if ((multipleFlag && keyMode !== 2) || !multipleFlag) {
    gridMain.selectionInfo.removeStartAnchorCell();
  }

  const rangeType = isRowSelectionMode(selectionMode) ? 'row' : 'cell';

  if (multipleFlag && keyMode >= 2) {
    // shift key
    const rangeInfo = { endIdx: rowIndex, endCol: selectRangeInfo.endCol, modifierKey: 2 } as SelectionRange;

    if (selectRangeInfo.startCol > -1) {
      rangeInfo.startCol = selectRangeInfo.startCol;
    }

    rangeInfo.type = rangeType;

    selectionInfo.setSelectionRangeInfo(
      {
        range: rangeInfo,
        isMouseDown: true,
      } as Selection,
      false,
      true,
    );
  } else if (multipleFlag && keyMode === 1) {
    // ctrl key

    selectionInfo.setSelectionRangeInfo(
      {
        range: {
          type: rangeType,
          startIdx: rowIndex,
          endIdx: rowIndex,
          startCol: selectRangeInfo.startCol,
          endCol: selectRangeInfo.endCol,
          modifierKey: 1,
        } as SelectionRange,
        isSelect: true,
        isMouseDown: true,
        startCell: { startIdx: rowIndex, startCol: selectRangeInfo.startCol },
      } as Selection,
      false,
      true,
    );
  } else {
    selectionInfo.setSelectionRangeInfo(
      {
        range: {
          type: rangeType,
          startIdx: rowIndex,
          endIdx: rowIndex,
          startCol: selectRangeInfo.startCol,
          endCol: selectRangeInfo.endCol,
        } as SelectionRange,
        isSelect: true,
        isMouseDown: true,
        startCell: { startIdx: rowIndex, startCol: cellIdx },
      } as Selection,
      true,
      true,
    );
  }

  window.getSelection()?.removeAllRanges();
}
