import type { BodyEvent } from './BodyEvent';
import type { PointerContext } from '../../../../event/PointerContext.js';
import type { PointerSession } from '../../../../event/PointerSession.js';
import { CellClickHandler } from './CellClickHandler';
/**
 * RowMoveHandler class
 *
 * @class RowMoveHandler
 * @typedef {RowMoveHandler}
 */
export declare class RowMoveHandler extends CellClickHandler {
    priority: number;
    private readonly ROW_DRAG_RATIO;
    private readonly rowMoveOptions;
    private readonly rowMoveDropHelperElement;
    private readonly language;
    private rowMoveElement;
    private dropRowIdx;
    private moveStartItem;
    private moveRowIndexs;
    private moveViewItems;
    private isDropForbidden;
    private isMoveRowSequential;
    private readonly isSelectionRowMode;
    private dragActive;
    private lastDropItemIdx;
    private lastPosition;
    private treeDropKey;
    private treeDrop?;
    private treeMoveIndex?;
    private lastMoveSession?;
    constructor(context: PointerContext, bodyEvent: BodyEvent);
    initTemplate(): void;
    /** 트리 그리드이면 트리 데이터 매니저를 반환한다. */
    private getTreeManager;
    canHandle(session: PointerSession): boolean;
    /** 숨김 컨테이너에 붙여 둔 드래그 도우미 요소를 제거한다. */
    destroy(): void;
    onClick(_session: PointerSession): void;
    onActivate(session: PointerSession): false | undefined;
    /** 자동 스크롤로 행이 밀리면 포인터가 멈춰 있어도 드롭 위치를 다시 계산한다. */
    protected onAutoScrolled(): void;
    /** move 중 */
    onPointerMove(session: PointerSession): void;
    /**
     * 트리 그리드의 드롭 위치 계산.
     * 마우스가 올라간 행을 기준으로 앞(before)·뒤(after)·안(inside)을 정한다.
     * inside 는 allowChangeParent 가 true 일 때만 행 가운데 영역에서 선택된다.
     *
     * @param viewRowIdx 화면에서의 행 순번
     * @param offsetInRow 행 안에서의 세로 위치(px)
     */
    private onTreePointerMove;
    /**
     * 트리 그리드에서 놓았을 때 노드를 자손과 함께 옮긴다.
     */
    private dropTreeNodes;
    /** 드롭하지 못하고 끝난 드래그의 dragEnd 를 호출한다(마지막으로 계산한 위치를 넘긴다). */
    private callDragEnd;
    /**
     * drop 금지 시, 드롭 위치에 X 표시, 허용 시 O 표시
     */
    preventDrop(): void;
    onPointerUp(session: PointerSession): void;
}
