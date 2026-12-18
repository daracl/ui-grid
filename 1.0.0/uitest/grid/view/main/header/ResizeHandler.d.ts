import type { HeaderEvent } from './HeaderEvent';
import type { PointerContext } from '../../../event/PointerContext.js';
import type { PointerSession } from '../../../event/PointerSession.js';
import type { HeaderResize } from '../../../types/GridOptions.js';
import { BasePointerHandler } from '../../../event/PointerHandler.js';
/**
 * ResizeHandler class
 *
 * @class ResizeHandler
 * @typedef {ResizeHandler}
 */
export declare class ResizeHandler extends BasePointerHandler {
    priority: number;
    protected readonly rowHeight: number;
    protected resizeOpts: HeaderResize;
    private readonly resizeUpdate;
    private readonly resizerHelperElement;
    private resizeIdx;
    private resizeMoveX;
    private positionLeft;
    constructor(context: PointerContext, _headerEvent: HeaderEvent);
    onPointerDown(session: PointerSession): void;
    onActivate(_session: PointerSession): void;
    onPointerMove(session: PointerSession): void;
    onPointerUp(_session: PointerSession): void;
    /**
     * header column resize
     *
     * @public
     * @param {number} resizeIdx resize index
     * @param {number} resizeWidth resize width
     */
    headerColumnResize(resizeIdx: number, resizeWidth: number): void;
    onDoubleClick(_session: PointerSession): void;
}
