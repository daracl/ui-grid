import type { Config } from '../types/GridConfig.js';
import type { FieldItem } from '../types/GridField.js';
import type { ValidResult } from '../types/ValidResult.js';
/**
 *  validator  ,  regexp 체크 .

* @param {*} rowItem
 * @param {FieldItem} field
 * @param {ValidResult} result
 * @returns {(ValidResult | boolean)}
 */
export declare const validator: (value: string, field: FieldItem, rowItem: any, gridConfig: Config, result: ValidResult) => ValidResult | null;
