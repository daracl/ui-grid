import type { Config } from '../types/GridConfig.js';
import type { OptionCallback } from '../types/Common.js';
import type { ResolvedToolbarFieldItem } from '../types/Toolbar.js';
import type { GridMain } from '../view/GridMain.js';
/**
 *
 */
export declare abstract class ToolBarRenderer {
    protected isClick: boolean;
    protected readonly cfg: Config;
    protected field: ResolvedToolbarFieldItem;
    protected fieldName: string;
    protected gridMain: GridMain;
    protected language: import("../util/Language").Language;
    protected fieldElement: HTMLElement;
    private enabledView;
    protected readonly rendererContainer: HTMLElement;
    private validatorElement;
    private isInit;
    private beforeValue;
    constructor(field: ResolvedToolbarFieldItem, gridMain: GridMain);
    /**
     * event class
     *
     * @public
     * @param {string} addClass
     * @returns {string}
     */
    getRendererClassName(addClass: string): string;
    /**
     * view render
     *
     * @public
     * @abstract
     * @param {HTMLElement} element cell element
     */
    abstract render(element: HTMLElement): void;
    afterRender(): void;
    protected textRender(element: HTMLElement, type: string): HTMLInputElement;
    initTextEvt(contentElement: HTMLInputElement): void;
    /**
     * cell click event
     * @param e click event object
     * @param eventElement  event element
     */
    click(e: Event, eventElement: HTMLElement): void;
    changeValue(newValue: any): void;
    search(e: Event): void;
    /** 입력 중 값이 바뀌는 검색어 필드인지 여부. change 트리거에서 제외한다. */
    protected isSearchInput(): boolean;
    getToolbarValues(): Record<string, unknown>;
    getControlElement(fieldElement: HTMLElement): HTMLElement;
    abstract setValue(values: any): void;
    abstract getValue(): any;
    supportsEdit(): boolean;
    isEnabledView(): boolean;
    private getFieldElement;
    show(): void;
    hide(): void;
    setDisabled(disabled: boolean): void;
    refreshCondition(): void;
    protected evaluateCondition(condition: boolean | OptionCallback | undefined, defaultValue: boolean): boolean;
    private isVisible;
    private isDisabled;
}
