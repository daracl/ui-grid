import type { Body } from '../Body';
import type { EventHandler } from '../../../../event/EventHandler.js';
import type { SelectionInfo } from '../../../../selection/selection.js';
import type { GridMain } from '../../../GridMain.js';
/**
 * keydown event class
 *
 * Keyboard navigation + virtual scroll optimized implementation.
 */
export declare class KeydownEvent implements EventHandler {
    private readonly body;
    private readonly gridMain;
    private readonly selectionInfo;
    private pasteElement;
    /**
     * 같은 frame에서 발생한 scroll 요청을 합친다.
     */
    private pendingScroll;
    /**
     * 실제 scroll 실행 예약 여부.
     *
     * RAF는 항상 하나만 유지한다.
     */
    private scrollRafId;
    /**
     * 병합 셀 좌우 이동 기준 행.
     */
    private navAnchor;
    constructor(gridMain: GridMain, body: Body, selectionInfo: SelectionInfo);
    /**
     * keydown event
     */
    init(): void;
    /**
     * navigation key 여부
     */
    private isNavigationKey;
    /**
     * 방향키 navigation
     */
    private arrowKeydownEvent;
    /**
     * 셀이 속한 병합 블록 범위(rowSpanFields 미사용·병합 컬럼이 아니면 자기 자신).
     */
    private getRowSpanRange;
    /**
     * 좌우 이동 시 이동할 행 index.
     *
     * Excel처럼 병합 셀에 진입하기 전 행(anchor)을 기억했다가, 병합 셀을 벗어나면 그 행으로 복귀한다.
     * 이동 대상 컬럼이 병합 블록이면 블록 시작 행(실제 표시되는 셀)으로 맞춘다.
     */
    private getHorizontalMoveRowIndex;
    /**
     * Down row index
     */
    private getDownRowIndex;
    /**
     * Up row index
     */
    private getUpRowIndex;
    /**
     * Left column index
     */
    private getLeftColumnIndex;
    /**
     * Right column index
     */
    private getRightColumnIndex;
    /**
     * 현재 이동 위치가 viewport 밖인지 확인
     */
    private insideScrollCheck;
    /**
     * 세로 스크롤 후 화면 첫 행이 될 row index(스크롤 불필요 시 -1).
     *
     * - 위쪽 화면 밖: 이동 행(병합 블록 시작)을 화면 맨 위에 맞춘다.
     * - 아래쪽 화면 밖, 또는 revealRowSpan이고 병합 블록이 화면 아래로 넘칠 때:
     *   블록(이동 행 ~ 블록 끝)이 온전히 보이는 행 수 안에 들어가면 블록 끝을 화면 맨 아래에,
     *   들어가지 않으면 이동 행을 화면 맨 위에 맞춘다. 병합이 아닌 셀은 블록 끝 = 이동 행이다.
     *
     * @param vertical getScrollDirectionCode의 세로 코드(0: 화면 안, 1: 위, 2: 아래)
     */
    private getVerticalScrollRowIndex;
    /**
     * Vertical scroll cache
     */
    private scheduleVerticalScroll;
    /**
     * Horizontal scroll cache
     */
    private scheduleHorizontalScroll;
    /**
     * scroll 실행
     */
    private scheduleScrollFrame;
    destroy(): void;
}
