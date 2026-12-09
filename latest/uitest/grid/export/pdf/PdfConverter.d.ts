export { normalizePdfCellValue } from './PdfValue';
export interface PdfColumn {
    name: string;
    label: string;
    width?: number;
    align?: 'left' | 'center' | 'right';
}
export interface PdfCellGradient {
    startColor: string;
    endColor: string;
}
export interface PdfBorderSide {
    color: string;
    width: number;
    style?: 'solid' | 'dashed' | 'dotted' | 'double';
}
export interface PdfCellBorders {
    top?: PdfBorderSide;
    right?: PdfBorderSide;
    bottom?: PdfBorderSide;
    left?: PdfBorderSide;
}
export type PdfCellChart = {
    type: 'bar';
    value: number;
    minimum: number;
    maximum: number;
    label: string;
    color: string;
} | {
    type: 'sparkline' | 'sparklineBar';
    values: number[];
};
export interface PdfTableData {
    firstPageHeader?: PdfHeaderCell[][];
    columns: PdfColumn[];
    rows: string[][];
    cellBackgrounds?: (string | undefined)[][];
    cellBorders?: (PdfCellBorders | undefined)[][];
    headerCellBorders?: (PdfCellBorders | undefined)[];
    cellCharts?: (PdfCellChart | undefined)[][];
    cellTextColors?: (string | undefined)[][];
    headerBackgrounds?: (string | undefined)[];
    headerTextColors?: (string | undefined)[];
    headerGradients?: (PdfCellGradient | undefined)[];
    tableBorders?: PdfCellBorders;
    /** 본문 세로 셀 병합(rowSpanFields). 값·배경·글자색은 병합 시작 셀 기준이며 페이지가 바뀌면 다시 표시한다. */
    bodyMerges?: PdfBodyMerge[];
}
export interface PdfBodyMerge {
    /** 병합 시작 행 index(rows 기준) */
    row: number;
    /** 컬럼 index(columns 기준) */
    column: number;
    /** 병합 행 수(2 이상) */
    rowSpan: number;
}
export interface PdfHeaderCell {
    label: string;
    column: number;
    colSpan: number;
    rowSpan: number;
    background?: string;
    textColor?: string;
    gradient?: PdfCellGradient;
    borders?: PdfCellBorders;
}
export interface PdfExportOptions {
    fileName?: string;
    title?: string;
    author?: string;
    pageSize?: string | [number, number];
    orientation?: 'portrait' | 'landscape';
    margin?: number;
    fontName?: string;
    /** 글꼴 파일 URL. customFont 데이터가 있으면 해당 데이터를 우선 사용한다. */
    fontUrl?: string;
    fontSize?: number;
    /** rowSpanFields 셀 병합을 PDF 본문에 반영한다. 기본값 true. */
    mergeCells?: boolean;
    customFont?: {
        name: string;
        data: Uint8Array | ArrayBuffer;
    };
}
export declare class PdfConverter {
    convert(data: PdfTableData, options?: PdfExportOptions): Promise<Blob>;
    /**
     * 본문 병합 정보를 행 단위로 조회할 수 있게 준비한다.
     * 병합에 포함된 셀(시작 셀 포함)은 행 그리기에서 값·배경·차트를 비우고, 병합 내부 가로 테두리를 지운다.
     */
    private createBodyMergeLayout;
    /**
     * 현재 페이지(firstRow ~ lastRow)에 걸친 병합 셀 구간의 배경과 값을 그린다.
     * 값·배경·글자색은 병합 시작 행 기준이고 세로 가운데 정렬한다.
     */
    private drawBodyMerges;
    download(blob: Blob, fileName?: string): void;
    private getColumnWidths;
    private getRowHeight;
    private drawRow;
    private drawCellChart;
    private drawCellBorders;
}
export declare function normalizePdfColor(value: string): string;
