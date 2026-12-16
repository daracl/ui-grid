import type { Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { ValidResult } from '@t/ValidResult';
import { regexpValidator } from './regexpValidator';

/**
 *  validator  ,  regexp 체크 .

* @param {*} rowItem
 * @param {FieldItem} field
 * @param {ValidResult} result
 * @returns {(ValidResult | boolean)}
 */
export const validator = (
  value: string,
  field: FieldItem,
  rowItem: any,
  gridConfig: Config,
  result: ValidResult,
): ValidResult | null => {
  const editRenderer = field.editRenderer;
  if (!editRenderer) return null;

  if (editRenderer.validator) {
    result.validator = editRenderer?.validator(field, rowItem);
    if (typeof result.validator === 'object') {
      return result;
    }
  }

  result = regexpValidator(value, field, result);

  if (result.regexp) {
    return result;
  }

  if (editRenderer.different) {
    const diffFieldName = editRenderer.different.field;

    if (
      gridConfig.allFieldMap.has(diffFieldName)
      // eslint-disable-next-line eqeqeq -- 숫자 필드와 문자열 입력값을 같은 값으로 비교한다
      && value == gridConfig.allFieldMap.get(diffFieldName)?.$renderer.getValue(rowItem)
    ) {
      result.message = editRenderer.different.message;
      return result;
    }
  }

  if (editRenderer.identical) {
    const diffFieldName = editRenderer.identical.field;

    if (
      gridConfig.allFieldMap.has(diffFieldName)
      // eslint-disable-next-line eqeqeq -- 숫자 필드와 문자열 입력값을 같은 값으로 비교한다
      && value != gridConfig.allFieldMap.get(diffFieldName)?.$renderer.getValue(rowItem)
    ) {
      result.message = editRenderer.identical.message;
      return result;
    }
  }

  return null;
};
