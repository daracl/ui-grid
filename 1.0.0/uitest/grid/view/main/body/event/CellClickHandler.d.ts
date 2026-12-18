import type { BodyEvent } from './BodyEvent';
import type { ScrollDirectionX, ScrollDirectionY } from '../../../../constants.js';
import type { PointerContext } from '../../../../event/PointerContext.js';
import type { PointerSession } from '../../../../event/PointerSession.js';
import type { SelectionInfo } from '../../../../selection/selection.js';
import type { CellInfo } from '../../../../types/GridConfig.js';
import { BasePointerHandler } from '../../../../event/PointerHandler.js';
/**
 * CellClickHandler class
 *
 * @class CellClickHandler
 * @typedef {CellClickHandler}
 */
export declare class CellClickHandler extends BasePointerHandler {
    priority: number;
    protected readonly rowHeight: number;
    protected readonly selectionInfo: SelectionInfo;
    private readonly bodyDragDelay;
    protected readonly selectionMode: string;
    protected bodyPosition: any;
    private readonly moveRange;
    private beforeEndIdx;
    private beforeEndCol;
    private readonly cellClickFn;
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
    private cellElement;
    protected scrollDirectionX: ScrollDirectionX | null;
    protected scrollDirectionY: ScrollDirectionY | null;
    protected dragAnimationId: number;
    private lastScrollTime;
    private currentSelectionMode;
    private readonly cellDblClick;
    private readonly isCellDbClickEvent;
    private readonly bodyElement;
    constructor(context: PointerContext, _bodyEvent: BodyEvent);
    onPointerDown(session: PointerSession): void;
    onActivate(_session: PointerSession): void;
    onPointerMove(session: PointerSession): void;
    protected startAutoScroll(selection?: boolean): void;
    /** 드래그 자동 스크롤로 화면이 움직인 직후 호출된다. 하위 클래스가 위치를 다시 계산할 때 쓴다. */
    protected onAutoScrolled(): void;
    /** 드래그 자동 스크롤이 남아 있으면 멈춘다. */
    destroy(): void;
    protected stopAutoScroll(): void;
    onPointerUp(_session: PointerSession): void;
    onClick(session: PointerSession): void;
    onDoubleClick(session: PointerSession): void;
    protected setCellClick(e: Event, cellInfo: CellInfo, multipleFlag: boolean, selectionMode: string, cellElement: HTMLElement): void;
}
