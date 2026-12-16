import type { FieldItem } from '@/types/GridField';
import type { GridOptions } from '@/types/GridOptions';
import type { SummaryItem } from '@/types/Summary';
import { formatValue } from './formatUtils';

/** field를 우선하고 기존 name 설정도 지원한다. */
export function getSummaryField(summary: SummaryItem): string {
  return summary.field ?? summary.name ?? '';
}

export function formatSummaryValue(value: number, summary: SummaryItem | undefined, field: FieldItem): string {
  const displayFormat = summary?.displayFormat ?? field.displayFormat;
  return String(displayFormat ? formatValue(value, displayFormat) : value);
}

export function getGroupSummaries(options: Pick<GridOptions, 'groupSummaryFields'>): SummaryItem[] {
  return options.groupSummaryFields ?? [];
}

export function getGroupSummaryFields(options: Pick<GridOptions, 'groupSummaryFields'>): string[] {
  return getGroupSummaries(options).map((item) => getSummaryField(item));
}

export function calculateGroupSummary(items: Record<string, any>[], summary: SummaryItem): number {
  if (typeof summary.expression === 'function') {
    const result = summary.expression(items);
    if (typeof result !== 'number' || !Number.isFinite(result)) {
      throw new TypeError(`Group summary callback for ${summary.field} must return a finite number`);
    }
    return result;
  }
  if (summary.expression === 'count') return items.length;
  const mode = summary.expression;
  if (!mode || !['sum', 'avg', 'min', 'max'].includes(mode))
    throw new Error(`Unsupported group summary expression: ${mode}`);
  // 숫자 문자열은 허용하고 빈 값은 집계에서 제외한다. 행마다 임시 객체를 만들지 않고 바로 누적한다.
  const field = getSummaryField(summary);
  let count = 0;
  let result = mode === 'min' ? Infinity : mode === 'max' ? -Infinity : 0;
  for (let i = 0; i < items.length; i++) {
    const value = items[i][field];
    if (value === null || value === undefined || value === '') continue;
    const number = Number(value);
    if (!Number.isFinite(number)) continue;

    if (mode === 'min') {
      if (number < result) result = number;
    } else if (mode === 'max') {
      if (number > result) result = number;
    } else {
      result += number;
    }
    count++;
  }
  if (count === 0) return 0;

  return mode === 'avg' ? result / count : result;
}
