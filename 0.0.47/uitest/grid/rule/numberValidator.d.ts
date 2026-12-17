import type { Config } from '../types/GridConfig.js';
import type { FieldItem } from '../types/GridField.js';
import type { ValidResult } from '../types/ValidResult.js';
/**
 * 숫자 유효성 체크
 *
 * @param {string} value
 * @param {FieldItem} field
 * @returns {(ValidResult | boolean)}
 */
export declare const numberValidator: (value: string, field: FieldItem, rowItem: any, gridConfig: Config) => ValidResult | null;
