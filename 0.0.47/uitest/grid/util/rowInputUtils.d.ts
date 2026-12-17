import type { RowId } from '../types/Common.js';
/** 기존 행을 매번 훑지 않고 이미 있는 행·ID인지 바로 확인하는 조회 함수 */
export interface ExistingRowLookup {
    hasRow: (item: any) => boolean;
    hasId: (id: RowId) => boolean;
}
/** 잘못된 행만 제외한다. ID는 첫 행/기존 행 우선이며 누락 ID는 초기화 단계에서 생성한다. */
export declare function filterInputRows(items: any[], idFields: string[], existing?: Iterable<any> | ExistingRowLookup, childrenField?: string): any[];
/** 부모를 하나만 갖는 flat 트리에서 순환 구성원만 제외하고 정상 자손은 보존한다. */
export declare function excludeParentCycles(items: any[], idField: string, parentField: string): any[];
