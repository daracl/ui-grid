import type { GridMain } from '../GridMain';
import type { DaraElement } from '../../element/DaraElement.js';
/**
 * Summary class
 *
 * @class Summary
 * @typedef {Summary}
 */
export declare class Summary {
    private readonly gridMain;
    private readonly cfg;
    private readonly summaryOpts;
    private readonly _isActive;
    private summaryElement;
    private leftElement;
    private centerElement;
    private rightElement;
    private allSummaryRenders;
    private drawRows?;
    constructor(gridMain: GridMain);
    init(): void;
    private initRenderer;
    isEnabled(): boolean;
    getElement(): DaraElement;
    setGridPanelWidth(mainLeftWidth: number, mainCenterWidth: number, mainRightWidth: number): void;
    setCenterElementStyle(styleCss: any): void;
    /**
     * 요약 계산에 쓸 현재 표시 대상 행 목록을 돌려준다.
     * 요약을 한 번 그리는 동안에는 항목 수와 관계없이 목록을 한 번만 만든다.
     *
     * @param copied true 면 내부 필드를 뺀 얕은 복사본(사용자 함수 전달용), false 면 원본 행(읽기 전용)
     * @returns 행 목록
     */
    getRowItems(copied: boolean): Record<string, any>[];
    drawData(): void;
    private createTemplate;
    /**
     * html template
     *
     * @public
     * @param {string} type position type
     * @returns {string} template string
     */
    template(type: string): string;
    /**
     * row template
     *
     * @private
     @param {SummaryConfig} summaryConfig summary 설정
     @param {number} startCol 시작 col
     * @param {FieldItem[]} fields fields 정보
     * @returns {string} template
     */
    private rowTemplate;
}
