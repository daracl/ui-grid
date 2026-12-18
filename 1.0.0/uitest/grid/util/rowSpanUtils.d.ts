import type { Config } from '../types/GridConfig.js';
import type { RowId, ViewItem } from '../types/Common.js';
type GetRowItem = (rowId: RowId) => any;
export interface RowSpanRange {
    /** 병합 블록 시작 행 index */
    start: number;
    /** 병합 블록 끝 행 index(포함) */
    end: number;
}
/**
 * field가 병합 기준으로 사용하는 rowSpanFields 키 목록.
 * 상위 병합 필드 값까지 모두 같아야 병합되므로 자기 자신까지의 prefix를 반환한다.
 *
 * @param rowSpanFields rowSpanFields 옵션
 * @param fieldName 대상 field name
 * @returns 병합 비교 키 목록(병합 대상이 아니면 빈 배열)
 */
export declare function getRowSpanKeys(rowSpanFields: string[] | undefined, fieldName?: string): string[];
/**
 * start 행부터 같은 병합 블록이 끝나는 위치(exclusive)를 구한다.
 * 병합 블록은 데이터 행에서만 시작한다(그룹 행에서 시작하면 단독 셀).
 *
 * @param limit 탐색 상한(exclusive). 기본값은 viewItems 길이
 * @returns 병합 블록 다음 행 index(병합이 없으면 start + 1)
 */
export declare function getRowSpanEnd(viewItems: ViewItem[], getRowItem: GetRowItem, keys: string[], start: number, limit?: number, groupingFields?: string[]): number;
/**
 * rowIdx가 속한 병합 블록의 시작/끝 행 index를 데이터 기준으로 구한다.
 * rowIdx가 블록 안의 하위 그룹 소계 행이어도 그 블록 범위를 반환한다.
 */
export declare function getRowSpanRange(viewItems: ViewItem[], getRowItem: GetRowItem, keys: string[], rowIdx: number, groupingFields?: string[]): RowSpanRange;
/**
 * 그리드 셀(rowIdx, colIdx)이 속한 병합 블록 범위.
 * 병합 컬럼이 아니면 { start: rowIdx, end: rowIdx }를 반환한다.
 */
export declare function getCellRowSpanRange(cfg: Config, rowSpanFields: string[] | undefined, rowIdx: number, colIdx: number, groupingFields?: string[]): RowSpanRange;
export interface RowSpanMerge {
    /** 병합 필드명 */
    field: string;
    /** 병합 시작 행 index */
    start: number;
    /** 병합 끝 행 index(포함) */
    end: number;
}
/**
 * 전체 view 행 기준 병합 구간 목록(2행 이상만). 파일 내보내기(Excel·PDF)에서 사용한다.
 * 결과는 rowSpanFields 순서, 같은 필드 안에서는 행 순서로 정렬된다.
 */
export declare function getRowSpanMerges(viewItems: ViewItem[], getRowItem: GetRowItem, rowSpanFields: string[], groupingFields?: string[]): RowSpanMerge[];
export {};
