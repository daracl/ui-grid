import type { FilterCondition, FilterValueType } from '@/util/filterUtils';
import { createRowFilter, DEFAULT_FILTER_OPERATORS, resolveFilterOperators } from '@/util/filterUtils';

const condition = (field: string, op: string, text: string, logic: 'and' | 'or' = 'and'): FilterCondition => ({ field, op, text, logic });

const types: Record<string, FilterValueType> = { name: 'string', dept: 'string', age: 'number' };

const build = (conditions: FilterCondition[], matchCase = false) =>
  createRowFilter(conditions, (fieldName) => types[fieldName] ?? 'string', DEFAULT_FILTER_OPERATORS, matchCase);

describe('createRowFilter', () => {
  it('유효한 조건이 없으면 필터를 만들지 않는다', () => {
    expect(build([])).toBeUndefined();
    expect(build([condition('name', 'contains', '')])).toBeUndefined();
    expect(build([condition('', 'contains', 'a')])).toBeUndefined();
    expect(build([condition('name', 'unknown', 'a')])).toBeUndefined();
  });

  it.each([
    ['contains', 'ell', true],
    ['notContains', 'ell', false],
    ['equals', 'hello', true],
    ['notEquals', 'hello', false],
    ['startsWith', 'he', true],
    ['endsWith', 'he', false],
  ])('문자 연산자 %s', (op, text, expected) => {
    const filter = build([condition('name', op, text)])!;
    expect(filter({ name: 'Hello' }) !== null).toBe(expected);
  });

  it('대소문자 구분을 적용한다', () => {
    const filter = build([condition('name', 'contains', 'hello')], true)!;
    expect(filter({ name: 'Hello' })).toBeNull();
    expect(filter({ name: 'say hello' })).toEqual(['name']);
  });

  it.each([
    ['=', '10', true],
    ['!=', '10', false],
    ['>', '9', true],
    ['>=', '10', true],
    ['<', '10', false],
    ['<=', '10', true],
  ])('숫자 연산자 %s', (op, text, expected) => {
    const filter = build([condition('age', op, text)])!;
    expect(filter({ age: 10 }) !== null).toBe(expected);
  });

  it('숫자가 아닌 값은 숫자 조건을 만족하지 않는다', () => {
    const filter = build([condition('age', '<', '10')])!;
    expect(filter({ age: null })).toBeNull();
    expect(filter({ age: '' })).toBeNull();
    expect(filter({ age: 'abc' })).toBeNull();
    expect(build([condition('age', '!=', 'abc')])!({ age: 3 })).toBeNull();
  });

  it('여러 필드의 조건을 AND 로 함께 적용한다', () => {
    const filter = build([condition('name', 'contains', 'kim'), condition('age', '>=', '30'), condition('dept', 'equals', 'dev')])!;
    expect(filter({ name: 'Kim', age: 30, dept: 'Dev' })).toEqual(['name', 'age', 'dept']);
    expect(filter({ name: 'Kim', age: 20, dept: 'Dev' })).toBeNull();
    expect(filter({ name: 'Lee', age: 40, dept: 'Dev' })).toBeNull();
  });

  it('AND 가 OR 보다 먼저 묶이고 만족한 조건 묶음의 필드를 반환한다', () => {
    // dept = hr OR (name contains kim AND age > 30)
    const filter = build([condition('dept', 'equals', 'hr'), condition('name', 'contains', 'kim', 'or'), condition('age', '>', '30')])!;
    expect(filter({ name: 'Choi', age: 20, dept: 'HR' })).toEqual(['dept']);
    expect(filter({ name: 'Kim', age: 31, dept: 'Dev' })).toEqual(['name', 'age']);
    expect(filter({ name: 'Kim', age: 25, dept: 'Dev' })).toBeNull();
  });

  it('값이 비어 있는 조건은 건너뛴다', () => {
    const filter = build([condition('name', 'contains', ''), condition('age', '>', '30', 'or')])!;
    expect(filter({ name: 'Lee', age: 31 })).toEqual(['age']);
    expect(filter({ name: 'Lee', age: 20 })).toBeNull();
  });
});

describe('resolveFilterOperators', () => {
  it('사용자 정의 연산자가 없으면 기본 연산자를 쓴다', () => {
    expect(resolveFilterOperators({})).toEqual(DEFAULT_FILTER_OPERATORS);
    expect(resolveFilterOperators(undefined).string).toBe(DEFAULT_FILTER_OPERATORS.string);
  });

  it('유효한 사용자 정의 연산자로 해당 타입 목록을 대체한다', () => {
    const even = { key: 'even', label: '짝수', test: (value: string) => Number(value) % 2 === 0 };
    const operators = resolveFilterOperators({ number: [even, { key: 'broken' }], string: 'invalid' });

    expect(operators.number).toEqual([even]);
    expect(operators.string).toBe(DEFAULT_FILTER_OPERATORS.string);
  });
});
