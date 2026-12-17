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
    constructor(context: PointerContext, bodyEvent: BodyEvent);
    initTemplate(): void;
    canHandle(session: PointerSession): boolean;
    /** 숨김 컨테이너에 붙여 둔 드래그 도우미 요소를 제거한다. */
    destroy(): void;
    onClick(_session: PointerSession): void;
    onActivate(session: PointerSession): false | undefined;
    /** move 중 */
    onPointerMove(session: PointerSession): void;
    /**
     * drop 금지 시, 드롭 위치에 X 표시, 허용 시 O 표시
     */
    preventDrop(): void;
    onPointerUp(session: PointerSession): void;
}
