/** 자동 맞춤 한 번 동안 텍스트 캐시와 DOM 일괄 측정을 관리한다. */
export declare class ColumnWidthMeasurement {
    readonly textWidths: Map<string, number>;
    textStyleReady: boolean;
    textCacheEnabled: boolean;
    textCacheHits: number;
    private readonly groups;
    add(region: Element, table: HTMLElement, cell: HTMLElement): void;
    measure(maxWidth: number): number;
}
