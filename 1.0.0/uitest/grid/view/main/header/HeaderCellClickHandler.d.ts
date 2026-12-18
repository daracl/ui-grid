import type { HeaderEvent } from './HeaderEvent';
import type { ScrollDirectionX } from '../../../constants.js';
import type { PointerContext } from '../../../event/PointerContext.js';
import type { PointerSession } from '../../../event/PointerSession.js';
import type { SelectionInfo } from '../../../selection/selection.js';
import type { CellInfo } from '../../../types/GridConfig.js';
import { BasePointerHandler } from '../../../event/PointerHandler.js';
/**
 * HeaderCellClickHandler class
 *
 * @class HeaderCellClickHandler
 * @typedef {HeaderCellClickHandler}
 */
export declare class HeaderCellClickHandler extends BasePointerHandler {
    priority: number;
    protected readonly rowHeight: number;
    protected readonly selectionInfo: SelectionInfo;
    private readonly dragDelay;
    protected readonly selectionMode: string;
    protected headerPosition: any;
    private beforeEndCol;
    private startCellIdx;
    private readonly editable;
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
    protected scrollDirectionX: ScrollDirectionX | null;
    protected dragAnimationId: number;
    private lastScrollTime;
    private currentSelectionMode;
    private readonly headerElement;
    constructor(context: PointerContext, _headerEvent: HeaderEvent);
    canHandle(session: PointerSession): void | boolean;
    onPointerDown(_session: PointerSession): void | boolean;
    onActivate(session: PointerSession): false | undefined;
    onPointerMove(session: PointerSession): void;
    protected startAutoScroll(_selection?: boolean): void;
    protected stopAutoScroll(): void;
    onPointerUp(_session: PointerSession): void;
    onClick(session: PointerSession): void;
}
