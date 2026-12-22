/**
 * full 검색 모드의 필터 조건 처리
 */

/** 필터 값 타입. 타입별로 사용할 수 있는 연산자가 다르다. */
export type FilterValueType = 'string' | 'number';

/** 필터 연산자 */
export interface FilterOperator {
  /** 연산자 구분 키 */
  key: string;
  /** 화면 표시 이름. 없으면 i18n 메시지(`search.op.{key}`) 또는 key 를 쓴다. */
  label?: string;
  /**
   * 조건 검사
   * @param value 행의 필드 값(문자열)
   * @param text 사용자가 입력한 조건 값
   * @param matchCase 대소문자 구분 여부
   */
  test: (value: string, text: string, matchCase: boolean) => boolean;
}

/** 필터 조건 한 줄 */
export interface FilterCondition {
  /** 앞 조건과의 결합 방식. 첫 번째 조건에서는 쓰지 않는다. */
  logic: 'and' | 'or';
  /** 대상 필드명 */
  field: string;
  /** 연산자 키 */
  op: string;
  /** 조건 값 */
  text: string;
}

export type FilterOperatorMap = Record<FilterValueType, FilterOperator[]>;

const normalize = (value: string, matchCase: boolean) => (matchCase ? value : value.toLowerCase());

const stringOperator = (key: string, compare: (value: string, text: string) => boolean): FilterOperator => ({
  key,
  test: (value, text, matchCase) => compare(normalize(value, matchCase), normalize(text, matchCase)),
});

const numberOperator = (key: string, compare: (value: number, text: number) => boolean): FilterOperator => ({
  key,
  label: key,
  test: (value, text) => {
    // 빈 값은 Number('') 가 0 이 되므로 숫자로 보지 않는다.
    if (value.trim() === '' || text.trim() === '') return false;

    const valueNumber = Number(value);
    const textNumber = Number(text);

    return !Number.isNaN(valueNumber) && !Number.isNaN(textNumber) && compare(valueNumber, textNumber);
  },
});

/** 기본 연산자 목록 */
export const DEFAULT_FILTER_OPERATORS: FilterOperatorMap = {
  string: [
    stringOperator('contains', (value, text) => value.includes(text)),
    stringOperator('notContains', (value, text) => !value.includes(text)),
    stringOperator('equals', (value, text) => value === text),
    stringOperator('notEquals', (value, text) => value !== text),
    stringOperator('startsWith', (value, text) => value.startsWith(text)),
    stringOperator('endsWith', (value, text) => value.endsWith(text)),
  ],
  number: [
    numberOperator('=', (value, text) => value === text),
    numberOperator('!=', (value, text) => value !== text),
    numberOperator('>', (value, text) => value > text),
    numberOperator('>=', (value, text) => value >= text),
    numberOperator('<', (value, text) => value < text),
    numberOperator('<=', (value, text) => value <= text),
  ],
};

/**
 * 사용자 정의 연산자(`GridOptions.operators`)를 기본 연산자와 합친다.
 * 타입별로 유효한 연산자 배열을 주면 해당 타입의 기본 목록을 대체한다.
 */
export function resolveFilterOperators(custom?: any): FilterOperatorMap {
  const result: FilterOperatorMap = { ...DEFAULT_FILTER_OPERATORS };

  for (const type of ['string', 'number'] as FilterValueType[]) {
    const operators = custom?.[type];
    if (!Array.isArray(operators)) continue;

    const valid = operators.filter((op) => op && typeof op.key === 'string' && typeof op.test === 'function');
    if (valid.length > 0) result[type] = valid;
  }

  return result;
}

/** 필드와 값이 입력되어 실제로 검사에 쓰이는 조건인지 확인한다. */
export function isActiveCondition(condition: FilterCondition): boolean {
  return condition.field !== '' && condition.text !== '';
}

/**
 * 필터 조건 목록으로 행 필터 함수를 만든다.
 *
 * 조건은 위에서부터 차례로 결합하며 AND 가 OR 보다 먼저 묶인다(`a OR b AND c` = `a OR (b AND c)`).
 * 서로 다른 필드의 조건을 섞어 쓸 수 있다. 유효한 조건이 없으면 undefined 를 반환한다.
 *
 * @param conditions 필터 조건 목록
 * @param getType 필드의 값 타입을 반환하는 함수
 * @param operators 타입별 연산자
 * @param matchCase 대소문자 구분 여부
 * @returns 조건을 만족하면 만족한 조건의 필드명 목록, 아니면 null 을 반환하는 함수
 */
export function createRowFilter(
  conditions: FilterCondition[],
  getType: (fieldName: string) => FilterValueType,
  operators: FilterOperatorMap,
  matchCase: boolean,
): ((item: any) => string[] | null) | undefined {
  type ConditionTest = { field: string; test: (value: string) => boolean };
  const orGroups: { fields: string[]; tests: ConditionTest[] }[] = [];

  for (const condition of conditions) {
    if (!isActiveCondition(condition)) continue;

    const operator = (operators[getType(condition.field)] ?? []).find((op) => op.key === condition.op);
    if (!operator) continue;

    const conditionTest: ConditionTest = {
      field: condition.field,
      test: (value) => operator.test(value, condition.text, matchCase),
    };

    if (orGroups.length < 1 || condition.logic === 'or') {
      orGroups.push({ fields: [condition.field], tests: [conditionTest] });
    } else {
      const group = orGroups[orGroups.length - 1];
      group.tests.push(conditionTest);
      if (!group.fields.includes(condition.field)) group.fields.push(condition.field);
    }
  }

  if (orGroups.length < 1) return undefined;

  return (item: any) => {
    for (const group of orGroups) {
      const passed = group.tests.every(({ field, test }) => {
        const rawValue = item?.[field];
        return test(rawValue == null ? '' : String(rawValue));
      });

      if (passed) return group.fields;
    }

    return null;
  };
}
