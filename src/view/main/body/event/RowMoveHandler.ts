import type { BodyEvent } from './BodyEvent';
import type {
  MovePosition,
} from '@/constants';
import type { PointerContext } from '@/event/PointerContext';
import type { PointerSession } from '@/event/PointerSession';
import type { TreeMoveIndex } from '@/service/TreeDataManager';
import type { RowId, TreeViewItem, ViewItem } from '@/types/Common';
import type { CellInfo, Selection, SelectionRange } from '@/types/GridConfig';
import type { RowMoveOptions } from '@/types/GridOptions';
import type { Language } from '@/util/Language';
import {
  HIDDEN_ELEMENT_SELECTOR,
  MovePositionMap,
  PointerStateMap,
  ROW_DRAG_HANDLE_NAME,
  ROW_FIELD,
} from '@/constants';
import { TreeDataManager } from '@/service/TreeDataManager';
import { getElementRect } from '@/util/domUtils';
import { dragVerticalMovePosition, isCellSelectionMode, isRowSelectionMode, isSequential } from '@/util/gridUtils';
import { setSafeHtml } from '@/util/utils';
import { CellClickHandler } from './CellClickHandler';

/**
 * RowMoveHandler class
 *
 * @class RowMoveHandler
 * @typedef {RowMoveHandler}
 */
export class RowMoveHandler extends CellClickHandler {
  priority = 10;

  private readonly ROW_DRAG_RATIO = 2;

  private readonly rowMoveOptions: RowMoveOptions;
  private readonly rowMoveDropHelperElement: HTMLElement;
  private readonly language: Language;

  private rowMoveElement: HTMLElement;

  private dropRowIdx = -1;
  private moveStartItem: CellInfo;

  private moveRowIndexs: number[] = [];
  private moveViewItems: any[] = [];

  private isDropForbidden = true;

  private isMoveRowSequential = false;

  private readonly isSelectionRowMode: boolean;

  // 드래그가 실제로 시작됐는지 여부(dragStart 가 허용한 뒤 true). dragEnd 호출 여부를 정한다.
  private dragActive = false;

  // 마지막으로 계산한 드롭 위치. 취소된 경우에도 dragEnd 에 넘긴다.
  private lastDropItemIdx = -1;
  private lastPosition: MovePosition = MovePositionMap.BEFORE;

  // 트리: 마지막으로 처리한 "행:위치" 와 실제 이동 기준
  private treeDropKey = '';
  private treeDrop?: { targetId: RowId; targetPosition: MovePosition; rowIdx: number; position: MovePosition };
  // 트리: 드래그하는 동안 이동 가능 여부 확인에 쓰는 색인(드래그 시작 때 한 번 만든다)
  private treeMoveIndex?: TreeMoveIndex;
  // 마지막 포인터 이동 세션. 자동 스크롤 중 드롭 위치를 다시 계산할 때 쓴다.
  private lastMoveSession?: PointerSession;

  public constructor(context: PointerContext, bodyEvent: BodyEvent) {
    super(context, bodyEvent);

    this.language = context.gridMain.i18n();

    this.rowMoveOptions = this.opts.body.rowMove as RowMoveOptions;

    this.isSelectionRowMode = isRowSelectionMode(this.selectionMode);

    this.rowMoveDropHelperElement = context.gridMain.element().findDaraElement('.dg-drop-indicator').getElement();
    this.initTemplate();
  }

  initTemplate() {
    const rowMoveElement = document.createElement('div');
    rowMoveElement.className = 'dg-row-move-helper';
    rowMoveElement.style.cssText = `height: ${this.rowHeight}px; display: none;`;

    const statusElement = document.createElement('div');
    statusElement.className = 'dg-row-move-status dg-icon';
    rowMoveElement.appendChild(statusElement);

    const helperElement = document.createElement('div');
    helperElement.className = 'dg-row-move-content';

    rowMoveElement.appendChild(helperElement);

    document.querySelector(HIDDEN_ELEMENT_SELECTOR)?.appendChild(rowMoveElement);
    this.rowMoveElement = rowMoveElement;
  }

  /** 트리 그리드이면 트리 데이터 매니저를 반환한다. */
  private getTreeManager(): TreeDataManager | undefined {
    const dataManager = this.cfg.dataManager;
    return dataManager instanceof TreeDataManager ? dataManager : undefined;
  }

  canHandle(session: PointerSession) {
    const moveRowItem = session.cellInfo as CellInfo;
    if (moveRowItem.viewItem?.groupRowType) {
      return false;
    }

    const rowMoveOptions = this.rowMoveOptions;
    const fieldName = moveRowItem.field?.name;

    const dragHandle = rowMoveOptions?.dragHandle;

    if (
      dragHandle !== 'ALL'
      && dragHandle !== fieldName
      && !(rowMoveOptions?.enabledDragHandle !== false && fieldName === ROW_DRAG_HANDLE_NAME)
    ) {
      return false;
    }

    // draggable 이 false 를 반환한 행은 드래그하지 않는다(일반 클릭으로 처리된다).
    if (rowMoveOptions?.draggable?.(moveRowItem.item, moveRowItem.rowIndex) === false) {
      return false;
    }

    this.moveRowIndexs.length = 0;
    this.moveViewItems.length = 0;
    this.dropRowIdx = -1;
    this.scrollDirectionX = null;
    this.scrollDirectionY = null;
    this.isDropForbidden = true;
    this.dragActive = false;
    this.lastDropItemIdx = -1;
    this.lastPosition = MovePositionMap.BEFORE;
    this.treeDropKey = '';
    this.treeDrop = undefined;

    return true;
  }

  /** 숨김 컨테이너에 붙여 둔 드래그 도우미 요소를 제거한다. */
  public destroy(): void {
    super.destroy();
    this.rowMoveElement?.remove();
  }

  onClick(_session: PointerSession): void {
    // click ignore
  }

  onActivate(session: PointerSession) {
    const cfg = this.cfg;
    const opts = this.opts;

    const moveStartItem = session.cellInfo as CellInfo;
    const rowMoveOptions = opts.body.rowMove;

    const allRange = this.cfg.selection.allRange;

    const moveRowIndexs: number[] = [];

    if (allRange.size > 0) {
      const col = moveStartItem.field.$colSeq;
      if (this.isSelectionRowMode) {
        const { colLength, startCol } = this.cfg.dataInfo;
        const lastCol = colLength - 1;
        for (const [, range] of allRange) {
          const { minIdx, maxIdx } = range;
          if (range.minCol === startCol && lastCol === range.maxCol) {
            for (let idx = minIdx; idx <= maxIdx; idx++) {
              if (range.mode === 'remove') {
                const removeIdx = moveRowIndexs.indexOf(idx);

                if (removeIdx !== -1) {
                  moveRowIndexs.splice(removeIdx, 1);
                }
              } else {
                moveRowIndexs.push(idx);
              }
            }
          } else {
            moveRowIndexs.length = 0;
            break;
          }
        }
      } else if (col > -1) {
        for (const [, range] of allRange) {
          const { minIdx, maxIdx } = range;
          let breakFlag = false;

          for (let idx = minIdx; idx <= maxIdx; idx++) {
            if (this.selectionInfo.isCellSelection(range, idx, col)) {
              if (range.mode === 'remove') {
                const removeIdx = moveRowIndexs.indexOf(idx);

                if (removeIdx !== -1) {
                  moveRowIndexs.splice(removeIdx, 1);
                }
              } else {
                moveRowIndexs.push(idx);
              }
            } else {
              breakFlag = true;
            }
          }
          if (breakFlag) {
            moveRowIndexs.length = 0;
            break;
          }
        }
      }
    }

    // 이동할 item 구하기
    const moveItems: any[] = [];

    if (moveRowIndexs.length > 0) {
      const viewItems = cfg.dataManager.getViewItems();
      if (moveRowIndexs.includes(moveStartItem.rowIndex)) {
        moveRowIndexs.sort((a, b) => a - b);
        for (const rowIdx of moveRowIndexs) {
          moveItems.push(cfg.dataManager.getRowItem(viewItems[rowIdx].id));
        }
      } else {
        moveRowIndexs.length = 0;
      }
    }

    if (moveRowIndexs.length < 1) {
      this.setCellClick(session.event, this.startCellInfo, this.multipleFlag, this.selectionMode, session.cellEl!);
      moveRowIndexs.push(moveStartItem.rowIndex);
      moveItems.push(moveStartItem.item);
    }

    // 함께 옮기는 행 중 draggable 이 false 인 행이 있으면 드래그하지 않는다.
    const draggable = rowMoveOptions?.draggable;
    if (draggable && moveRowIndexs.some((rowIdx, index) => draggable(moveItems[index], rowIdx) === false)) {
      return false;
    }

    if (rowMoveOptions?.dragStart?.({ moveItems }) === false) {
      return false;
    }

    this.moveRowIndexs = moveRowIndexs;
    this.moveViewItems = moveItems;
    this.isMoveRowSequential = isSequential(moveRowIndexs);
    this.moveStartItem = moveStartItem;
    const position = getElementRect(this.context.gridMain.getBody().getBodyElement().getElement(), true);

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

    const helperTemplate = rowMoveOptions?.dragTemplate?.({ moveItems: this.moveViewItems });
    const helperContent = this.rowMoveElement.querySelector('.dg-row-move-content') as HTMLElement;
    if (helperTemplate) {
      setSafeHtml(helperContent, helperTemplate);
    } else {
      helperContent.textContent = `${this.moveViewItems.length} ${this.language.getMessage('row')}`;
    }

    this.rowMoveElement.style.display = 'flex';
    this.treeMoveIndex = this.getTreeManager()?.createMoveIndex();
    this.dragActive = true;
  }

  /** 자동 스크롤로 행이 밀리면 포인터가 멈춰 있어도 드롭 위치를 다시 계산한다. */
  protected onAutoScrolled(): void {
    const session = this.lastMoveSession;
    if (!session || !this.dragActive) return;

    this.dropRowIdx = -1;
    this.treeDropKey = '';
    this.treeDrop = undefined;
    this.onPointerMove(session);
  }

  /** move 중 */
  onPointerMove(session: PointerSession) {
    if (session.state !== PointerStateMap.DRAGGING) return;
    this.lastMoveSession = session;
    const cfg = this.cfg;
    const bounds = this.gridBounds;
    const { x, y } = session.currentPos;
    this.rowMoveElement.style.transform = `translate(${x}px, ${y}px)`;
    const rowMoveDropHelperElement = this.rowMoveDropHelperElement;

    if (x < bounds.gridLeft - 3 || x > bounds.gridRight + 3 || y < bounds.top - 30 || y > bounds.bottom + 30) {
      this.stopAutoScroll();
      this.preventDrop();
      // 그리드 밖으로 나갔다가 같은 위치로 돌아와도 다시 계산하도록 초기화한다.
      this.dropRowIdx = -1;
      this.treeDropKey = '';
      this.treeDrop = undefined;

      return;
    }

    const rowHeight = this.rowHeight;

    const verticalMovePosition = dragVerticalMovePosition(
      cfg,
      y,
      rowHeight,
      this.startCellInfo,
      bounds.top,
      bounds.bottom,
    );

    this.scrollDirectionY = verticalMovePosition.scrollDirectionY;

    if (this.scrollDirectionY && this.dragAnimationId === 0) {
      this.startAutoScroll(false);
    }

    const viewRowIdx = verticalMovePosition.viewRowIdx;

    const moveViewRowY = y - this.bodyPosition.top;

    const offsetInRow = moveViewRowY - viewRowIdx * rowHeight;

    if (this.getTreeManager()) {
      this.onTreePointerMove(viewRowIdx, offsetInRow);
      return;
    }

    const isMoveUp = offsetInRow < rowHeight / this.ROW_DRAG_RATIO; // 상단 체크
    const isMoveDown = rowHeight - offsetInRow < rowHeight / this.ROW_DRAG_RATIO; // 하단 체크

    let helperViewIndex = this.dropRowIdx === -1 ? viewRowIdx : verticalMovePosition.rowIdx - cfg.scroll.startIdx;

    if (isMoveUp) {
      helperViewIndex = viewRowIdx;
    } else if (isMoveDown) {
      helperViewIndex = viewRowIdx + 1;
    }

    helperViewIndex = Math.max(0, Math.min(helperViewIndex, cfg.scroll.insideViewRow));

    const currentDropRowIdx = cfg.scroll.startIdx + helperViewIndex;

    if (this.dropRowIdx === currentDropRowIdx) {
      return;
    }

    const classlist = this.rowMoveElement.querySelector('.dg-row-move-status')!.classList;
    classlist.remove('dg-drop-invalid');
    classlist.add('dg-drop-valid');

    this.isDropForbidden = false;
    const moveRowIndexs = this.moveRowIndexs;
    if (this.isMoveRowSequential) {
      if (
        moveRowIndexs.includes(currentDropRowIdx)
        || (moveRowIndexs[moveRowIndexs.length - 1] < currentDropRowIdx && moveRowIndexs.includes(currentDropRowIdx - 1))
      ) {
        this.preventDrop();
        return;
      }
    }

    this.dropRowIdx = currentDropRowIdx;
    rowMoveDropHelperElement.style.transform = `translateY(${helperViewIndex * rowHeight}px)`;
    rowMoveDropHelperElement.style.display = 'block';

    const moveStartItem = this.moveStartItem;

    let position: MovePosition = MovePositionMap.BEFORE;
    let dropItemIdx = currentDropRowIdx;
    if (moveStartItem.rowIndex < currentDropRowIdx) {
      position = MovePositionMap.AFTER;
      dropItemIdx = currentDropRowIdx - 1;
    }

    this.lastDropItemIdx = dropItemIdx;
    this.lastPosition = position;

    if (
      this.rowMoveOptions.dragOver?.({
        moveItems: this.moveViewItems,
        dropItemIdx,
        position,
      }) === false
    ) {
      this.preventDrop();
    }
  }

  /**
   * 트리 그리드의 드롭 위치 계산.
   * 마우스가 올라간 행을 기준으로 앞(before)·뒤(after)·안(inside)을 정한다.
   * inside 는 allowChangeParent 가 true 일 때만 행 가운데 영역에서 선택된다.
   *
   * @param viewRowIdx 화면에서의 행 순번
   * @param offsetInRow 행 안에서의 세로 위치(px)
   */
  private onTreePointerMove(viewRowIdx: number, offsetInRow: number) {
    const cfg = this.cfg;
    const tree = this.getTreeManager()!;
    const viewItems = cfg.dataManager.getViewItems() as TreeViewItem[];

    if (viewItems.length === 0) {
      this.preventDrop();
      return;
    }

    const rowHeight = this.rowHeight;
    let rowIdx = cfg.scroll.startIdx + viewRowIdx;
    let ratio = offsetInRow / rowHeight;

    // 마지막 행 아래 빈 영역은 마지막 행의 뒤로 본다.
    if (rowIdx > viewItems.length - 1) {
      rowIdx = viewItems.length - 1;
      ratio = 1;
    } else if (rowIdx < 0) {
      rowIdx = 0;
      ratio = 0;
    }

    const allowChangeParent = this.rowMoveOptions.allowChangeParent === true;

    let position: MovePosition = ratio < 0.5 ? MovePositionMap.BEFORE : MovePositionMap.AFTER;
    if (allowChangeParent && ratio >= 0.25 && ratio <= 0.75) {
      position = MovePositionMap.INSIDE;
    }

    const key = `${rowIdx}:${position}`;
    if (key === this.treeDropKey) {
      return;
    }
    this.treeDropKey = key;
    this.treeDrop = undefined;
    this.lastDropItemIdx = rowIdx;
    this.lastPosition = position;

    const moveIds: RowId[] = this.moveViewItems.map((item) => item[ROW_FIELD.ID]);
    const hoverItem = viewItems[rowIdx];

    // 같은 화면 위치가 여러 트리 위치를 뜻할 수 있으므로 후보를 차례로 확인한다.
    const candidates: Array<{ id: RowId; position: MovePosition }> = [];
    const pushAfter = (id: RowId) => {
      candidates.push({ id, position: MovePositionMap.AFTER });
      // 마지막 자식의 뒤는 부모의 뒤와 같은 자리다.
      for (const ancestorId of tree.getTrailingAncestorIds(id)) {
        candidates.push({ id: ancestorId, position: MovePositionMap.AFTER });
      }
    };

    if (position === MovePositionMap.INSIDE) {
      candidates.push({ id: hoverItem.id, position });
    } else if (allowChangeParent) {
      // 펼쳐진 부모의 뒤는 화면에서 첫 번째 자식의 앞이므로 첫 번째 자식 앞으로 옮긴다.
      const next = viewItems[rowIdx + 1];
      if (position === MovePositionMap.AFTER && next && next.depth > hoverItem.depth) {
        candidates.push({ id: next.id, position: MovePositionMap.BEFORE });
      } else {
        candidates.push({ id: hoverItem.id, position });
      }
    } else if (position === MovePositionMap.AFTER) {
      // 부모를 바꿀 수 없으면 같은 부모 안에서 가능한 해석을 찾는다.
      pushAfter(hoverItem.id);
    } else {
      candidates.push({ id: hoverItem.id, position });
      const prev = viewItems[rowIdx - 1];
      if (prev) pushAfter(prev.id);
    }

    const resolved = candidates.find((item) => tree.canMoveNodes(moveIds, item.id, item.position, allowChangeParent, this.treeMoveIndex));

    if (!resolved) {
      this.preventDrop();
      return;
    }

    const target = { id: resolved.id };
    const targetPosition = resolved.position;

    const classlist = this.rowMoveElement.querySelector('.dg-row-move-status')!.classList;
    classlist.remove('dg-drop-invalid');
    classlist.add('dg-drop-valid');

    this.isDropForbidden = false;
    this.dropRowIdx = rowIdx;
    this.treeDrop = { targetId: target.id, targetPosition, rowIdx, position };

    // 앞·뒤는 행 사이의 선으로, 안은 행 전체를 감싸는 테두리로 표시한다.
    const indicator = this.rowMoveDropHelperElement;
    const viewRow = rowIdx - cfg.scroll.startIdx;
    const isInside = position === MovePositionMap.INSIDE;
    indicator.classList.toggle('dg-drop-inside', isInside);
    indicator.style.height = isInside ? `${rowHeight}px` : '';
    indicator.style.transform = `translateY(${(viewRow + (position === MovePositionMap.AFTER ? 1 : 0)) * rowHeight}px)`;
    indicator.style.display = 'block';

    if (this.rowMoveOptions.dragOver?.({ moveItems: this.moveViewItems, dropItemIdx: rowIdx, position }) === false) {
      this.preventDrop();
    }
  }

  /**
   * 트리 그리드에서 놓았을 때 노드를 자손과 함께 옮긴다.
   */
  private dropTreeNodes(tree: TreeDataManager) {
    const rowMoveOptions = this.rowMoveOptions;
    const moveItems = this.moveViewItems;
    const treeDrop = this.treeDrop;

    if (!treeDrop) {
      this.callDragEnd();
      return;
    }

    const params = { moveItems, dropItemIdx: treeDrop.rowIdx, position: treeDrop.position };

    if (rowMoveOptions?.drop?.(params) === false) {
      rowMoveOptions?.dragEnd?.(params);
      return;
    }

    const movedIds = tree.moveNodes(
      moveItems.map((item) => item[ROW_FIELD.ID]),
      treeDrop.targetId,
      treeDrop.targetPosition,
      rowMoveOptions.allowChangeParent === true,
    );

    if (movedIds.length > 0) {
      // 옮긴 행을 선택한다(화면에 보이는 행만).
      const indexes = movedIds.map((id) => tree.getViewItemIndex(id)).filter((index) => index >= 0);
      if (indexes.length > 0) {
        let startCol = this.cfg.dataInfo.startCol;
        let endCol = this.cfg.dataInfo.colLength - 1;
        if (isCellSelectionMode(this.selectionMode)) {
          startCol = this.cfg.selection.range.startCol;
          endCol = startCol;
        }

        this.selectionInfo.setSelectionRangeInfo(
          {
            range: {
              startIdx: Math.min(...indexes),
              endIdx: Math.max(...indexes),
              startCol,
              endCol,
            } as SelectionRange,
          } as Selection,
          true,
          true,
        );
      }

      // 부모가 펼쳐지거나 접히면 행 수가 달라지므로 본문 크기까지 다시 계산한다.
      this.context.gridMain.refreshBody(true, 'dragmove_redraw');
    }

    rowMoveOptions?.dragEnd?.(params);
  }

  /** 드롭하지 못하고 끝난 드래그의 dragEnd 를 호출한다(마지막으로 계산한 위치를 넘긴다). */
  private callDragEnd() {
    this.rowMoveOptions?.dragEnd?.({
      moveItems: this.moveViewItems,
      dropItemIdx: this.lastDropItemIdx,
      position: this.lastPosition,
    });
  }

  /**
   * drop 금지 시, 드롭 위치에 X 표시, 허용 시 O 표시
   */
  preventDrop() {
    const classlist = this.rowMoveElement.querySelector('.dg-row-move-status')!.classList;
    classlist.remove('dg-drop-valid');
    classlist.add('dg-drop-invalid');
    this.isDropForbidden = true;
    this.rowMoveDropHelperElement.style.display = 'none';
  }

  onPointerUp(session: PointerSession) {
    this.stopAutoScroll();
    let dropRowIdx = this.dropRowIdx;

    this.rowMoveDropHelperElement.style.display = 'none';
    this.rowMoveDropHelperElement.style.height = '';
    this.rowMoveDropHelperElement.classList.remove('dg-drop-inside');
    this.rowMoveElement.style.display = 'none';
    this.treeMoveIndex = undefined;
    this.lastMoveSession = undefined;

    // 드래그가 시작된 뒤에는 드롭 성공 여부와 관계없이 dragEnd 를 한 번 호출한다.
    const dragActive = this.dragActive;
    this.dragActive = false;

    if (this.isDropForbidden || dropRowIdx === -1) {
      if (!this.cfg.isBodyDragging && session.clickManager.getClickCount() === 1) {
        this.setCellClick(session.event, this.startCellInfo, this.multipleFlag, this.selectionMode, session.cellEl!);
      }
      if (dragActive) this.callDragEnd();
      return;
    }

    const treeManager = this.getTreeManager();
    if (treeManager) {
      this.dropTreeNodes(treeManager);
      return;
    }

    const cfg = this.cfg;
    const rowMoveOptions = this.rowMoveOptions;
    const moveItems = this.moveViewItems;
    const moveStartItem = this.moveStartItem;

    let position: MovePosition = MovePositionMap.BEFORE;

    if (moveStartItem.rowIndex < dropRowIdx) {
      position = MovePositionMap.AFTER;
    }

    // drop 과 dragEnd 에 같은 위치 정보를 넘긴다(놓은 기준 행의 번호).
    const dropParams = {
      moveItems,
      dropItemIdx: position === MovePositionMap.AFTER ? dropRowIdx - 1 : dropRowIdx,
      position,
    };

    if (rowMoveOptions?.drop?.(dropParams) === false) {
      rowMoveOptions?.dragEnd?.(dropParams);
      return;
    }

    const moveRowIndexs = this.moveRowIndexs;

    const ids = cfg.dataManager.getViewItems();

    for (let idx = moveRowIndexs.length - 1; idx >= 0; idx--) {
      const rowIndex = moveRowIndexs[idx];

      if (dropRowIdx > rowIndex) {
        --dropRowIdx;
      }

      ids.splice(rowIndex, 1);
    }

    // 정렬 정보가 없는 새 ViewItem 으로 넣는다(정렬이 다시 적용되면 정렬 순서로 돌아가야 한다).
    const moveViewItems: ViewItem[] = this.moveViewItems.map((item) => ({ id: item[ROW_FIELD.ID] } as ViewItem));

    ids.splice(dropRowIdx, 0, ...moveViewItems);

    // 정렬·검색·페이징이 없으면 원본 순서도 바꿔 이후 데이터 변경에서 이동한 순서가 유지되게 한다.
    if (!cfg.dataManager.applyMovedOrder(ids)) {
      cfg.dataManager.setViewItems(ids);
    }

    let startCol = cfg.dataInfo.startCol;
    let endCol = cfg.dataInfo.colLength - 1;
    if (isCellSelectionMode(this.selectionMode)) {
      startCol = cfg.selection.range.startCol;
      endCol = startCol;
    }

    const moveRange: any = {
      startIdx: dropRowIdx,
      startCol,
      endCol,
      endIdx: dropRowIdx + moveRowIndexs.length - 1,
    };

    this.selectionInfo.setSelectionRangeInfo(
      {
        range: moveRange as SelectionRange,
      } as Selection,
      true,
      true,
    );

    this.context.gridMain.getBody().dataDraw('dragmove_redraw');
    rowMoveOptions?.dragEnd?.(dropParams);
  }
}
