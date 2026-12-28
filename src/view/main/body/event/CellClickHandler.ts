import type { BodyEvent } from './BodyEvent';
import type {
  ScrollDirectionX,
  ScrollDirectionY,
} from '@/constants';
import type { PointerContext } from '@/event/PointerContext';
import type { PointerSession } from '@/event/PointerSession';
import type { SelectionInfo } from '@/selection/selection';
import type { CellInfo, Selection, SelectionRange } from '@/types/GridConfig';
import {
  LINE_NUMBER_NAME,
  ScrollDirectionXMap,
  ScrollDirectionYMap,
  SelectionModeMap,
} from '@/constants';
import { BasePointerHandler } from '@/event/PointerHandler';
import { selectCellOnInteraction } from '@/selection/selectCellOnInteraction';
import { getElementRect } from '@/util/domUtils';
import {
  dragHorizontalMovePosition,
  dragVerticalMovePosition,
  isDeletedItem,
  isFieldEditable,
  isMultipleSelectionMode,
} from '@/util/gridUtils';
import * as utils from '@/util/utils';

/**
 * CellClickHandler class
 *
 * @class CellClickHandler
 * @typedef {CellClickHandler}
 */
export class CellClickHandler extends BasePointerHandler {
  priority = 5;
  protected readonly rowHeight: number;

  protected readonly selectionInfo: SelectionInfo;
  private readonly bodyDragDelay = 150;

  protected readonly selectionMode: string;

  protected bodyPosition: any;

  private readonly moveRange: { endIdx: number; endCol: number } = { endIdx: -1, endCol: -1 };
  private beforeEndIdx = -1;
  private beforeEndCol = -1;

  private readonly cellClickFn: ((cellInfo: any) => void) | undefined;

  protected readonly multipleFlag: boolean;

  protected gridBounds: {
    gridLeft: number;
    gridRight: number;
    mainLeft: number;
    mainRight: number;
    top: number;
    bottom: number;
  };

  protected startCellInfo: CellInfo;
  private cellElement: HTMLElement;

  protected scrollDirectionX: ScrollDirectionX | null = null;
  protected scrollDirectionY: ScrollDirectionY | null = null;

  protected dragAnimationId = 0;
  private lastScrollTime = 0;

  private currentSelectionMode: string;

  private readonly cellDblClick: ((cellInfo: any) => any) | undefined;
  private readonly isCellDbClickEvent: boolean;

  private readonly bodyElement: HTMLElement;

  public constructor(context: PointerContext, _bodyEvent: BodyEvent) {
    super(context);

    this.selectionInfo = context.gridMain.selectionInfo;

    this.bodyElement = context.body?.getBodyElement().getElement() as HTMLElement;

    this.selectionMode = this.opts.selectionMode;

    this.multipleFlag = isMultipleSelectionMode(this.selectionMode);

    this.cellClickFn = this.opts.body.cellClick;

    const { rowHeight, enabledCellEdit } = this.cfg;
    this.rowHeight = rowHeight;

    this.cellDblClick = this.opts.body.cellDblClick;

    this.isCellDbClickEvent = enabledCellEdit || utils.isFunction(this.cellDblClick);
  }

  onPointerDown(session: PointerSession): void {
    this.cellElement = session.cellEl!;
    this.startCellInfo = session.cellInfo as CellInfo;
    this.currentSelectionMode = this.selectionMode;

    // 검색 위치 셋팅
    if (this.startCellInfo.rowIndex > -1) {
      this.cfg.searchMatchInfo.rowIndex = this.startCellInfo.rowIndex;
    }

    if (this.multipleFlag && session.cellInfo?.field.name === LINE_NUMBER_NAME) {
      this.currentSelectionMode = SelectionModeMap.multiRow;
    }
  }

  onActivate(_session: PointerSession) {
    const cfg = this.cfg;

    const position = getElementRect(this.bodyElement, true);

    const { mainLeftWidth, mainInsideWidth, mainRightWidth, mainBodyHeight } = cfg.dimensions;

    this.gridBounds = {
      gridLeft: position.left,
      gridRight: position.left + cfg.dimensions.mainTotalWidth,
      mainLeft: position.left + mainLeftWidth,
      mainRight: position.left + mainInsideWidth - mainRightWidth,
      top: position.top,
      bottom: position.top + mainBodyHeight,
    };

    this.bodyPosition = position;

    this.scrollDirectionX = null;
    this.scrollDirectionY = null;

    this.beforeEndIdx = -1;
    this.beforeEndCol = -1;
  }

  onPointerMove(session: PointerSession) {
    if (!this.multipleFlag) return;

    const cfg = this.cfg;
    const bounds = this.gridBounds;
    const { x, y } = session.currentPos;

    const moveRange = this.moveRange;
    moveRange.endCol = -1;
    moveRange.endIdx = -1;

    let hasMove = false;

    const moveXInfo = dragHorizontalMovePosition(
      cfg,
      x,
      this.bodyPosition.left,
      bounds.mainLeft,
      bounds.mainRight,
      this.beforeEndCol,
    );

    // console.log('moveXInfomoveXInfo : ', moveXInfo);

    if (moveXInfo.overCell > -1) {
      hasMove = true;
      moveRange.endCol = this.selectionInfo.getSelectionModeColInfo(
        this.currentSelectionMode,
        moveXInfo.overCell,
        cfg,
        this.cellElement,
        cfg.selection.isMouseDown,
      ).endCol;
    }

    const moveYInfo = dragVerticalMovePosition(cfg, y, this.rowHeight, this.startCellInfo, bounds.top, bounds.bottom);
    if (moveYInfo.rowIdx > -1) {
      hasMove = true;
      moveRange.endIdx = moveYInfo.rowIdx;
    }

    this.scrollDirectionX = moveXInfo.scrollDirectionX;
    this.scrollDirectionY = moveYInfo.scrollDirectionY;

    if (this.beforeEndIdx === moveRange.endIdx && this.beforeEndCol === moveRange.endCol) return;

    if (hasMove) {
      // 유효한 값(> -1)만 전달. 빠진 키는 merge 시 기존 범위 값이 유지된다.
      const changeRange = {} as SelectionRange;
      if (moveRange.endIdx > -1) changeRange.endIdx = moveRange.endIdx;
      if (moveRange.endCol > -1) changeRange.endCol = moveRange.endCol;

      this.selectionInfo.setSelectionRangeInfo(
        { range: changeRange } as Selection,
        false,
        this.scrollDirectionX === null && this.scrollDirectionY === null,
      );
    }

    this.beforeEndCol = moveRange.endCol;
    this.beforeEndIdx = moveRange.endIdx;

    if ((this.scrollDirectionX || this.scrollDirectionY) && this.dragAnimationId === 0) {
      this.startAutoScroll();
    }
  }

  protected startAutoScroll(selection = true) {
    if (this.dragAnimationId) return;

    this.lastScrollTime = 0;

    const cfg = this.cfg;

    const beforeMovePosition = { col: -1, rowIdx: -1 };

    const gridMain = this.context.gridMain;
    const scroll = gridMain.getScroll();
    const body = this.context.gridMain.getBody();

    const loop = (time: number) => {
      const scrollDirectionX = this.scrollDirectionX;
      const scrollDirectionY = this.scrollDirectionY;

      if (scrollDirectionX === null && scrollDirectionY === null) {
        this.stopAutoScroll();
        return;
      }

      if (time - this.lastScrollTime < this.bodyDragDelay) {
        this.dragAnimationId = requestAnimationFrame(loop);
        return;
      }

      this.lastScrollTime = time;

      let isDraw = false;

      const moveRangeInfo = {} as SelectionRange;

      if (scrollDirectionX !== null) {
        const isRight = scrollDirectionX === ScrollDirectionXMap.RIGHT;

        const endCol = isRight ? cfg.scroll.insideEndCol + 3 : cfg.scroll.insideStartCol - 3;

        if (beforeMovePosition.col !== endCol) {
          if ((isRight && cfg.fixedRightIndex === 0) || (!isRight && cfg.fixedLeftIndex === 0)) {
            moveRangeInfo.endCol = endCol;
          }

          scroll.moveHorizontalScroll({ direction: scrollDirectionX, colIdx: endCol, drawFlag: false });

          beforeMovePosition.col = endCol;
          isDraw = true;
        }
      }

      if (scrollDirectionY !== null) {
        const endIdx =
          scrollDirectionY === ScrollDirectionYMap.DOWN
            ? cfg.scroll.startIdx + cfg.scroll.insideViewRow + 1
            : cfg.scroll.startIdx - 1;

        if (beforeMovePosition.rowIdx !== endIdx) {
          moveRangeInfo.endIdx = endIdx;

          scroll.moveVerticalScroll({ direction: scrollDirectionY, drawFlag: false });

          beforeMovePosition.rowIdx = endIdx;
          isDraw = true;
        }
      }

      if (isDraw) {
        if (selection) {
          this.selectionInfo.setSelectionRangeInfo({ range: moveRangeInfo } as Selection, false, false);
        }

        body.dataDraw('dragscroll');
        this.onAutoScrolled();
      }

      this.dragAnimationId = requestAnimationFrame(loop);
    };

    this.dragAnimationId = requestAnimationFrame(loop);
  }

  /** 드래그 자동 스크롤로 화면이 움직인 직후 호출된다. 하위 클래스가 위치를 다시 계산할 때 쓴다. */
  protected onAutoScrolled(): void {
    // 기본 동작 없음
  }

  /** 드래그 자동 스크롤이 남아 있으면 멈춘다. */
  public destroy(): void {
    this.stopAutoScroll();
  }

  protected stopAutoScroll() {
    if (this.dragAnimationId !== 0) {
      cancelAnimationFrame(this.dragAnimationId);
      this.dragAnimationId = 0;
    }
  }

  onPointerUp(_session: PointerSession) {
    this.stopAutoScroll();
  }

  onClick(session: PointerSession): void {
    const isGroupRow = !!this.startCellInfo?.viewItem?.groupRowType;

    if (this.selectionMode !== SelectionModeMap.none) {
      this.setCellClick(
        session.event,
        this.startCellInfo,
        this.multipleFlag,
        this.currentSelectionMode,
        this.cellElement,
      );
    }

    if (!isGroupRow) {
      this.cellClickFn?.(this.startCellInfo);
    }
  }

  onDoubleClick(session: PointerSession): void {
    if (!this.isCellDbClickEvent) return;

    const cellInfo = session.cellInfo as CellInfo;
    if (cellInfo.viewItem?.groupRowType) return;

    const field = cellInfo.field;

    if (this.cellDblClick) {
      this.cellDblClick(this.startCellInfo);
    }

    // 삭제 표시 행은 편집에 들어가지 않는다.
    if (!field.$isAside && isFieldEditable(this.cfg, field) && !isDeletedItem(cellInfo.item)) {
      setTimeout(() => {
        field.$editRenderer.render(cellInfo, session.cellEl!);
      }, 10);
    }
  }

  protected setCellClick(
    e: Event,
    cellInfo: CellInfo,
    multipleFlag: boolean,
    selectionMode: string,
    cellElement: HTMLElement,
  ) {
    selectCellOnInteraction(this.context.gridMain, e, cellInfo, multipleFlag, selectionMode, cellElement);
  }
}
