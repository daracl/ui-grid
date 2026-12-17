import type { Config } from '../types/GridConfig.js';
import type { FieldItem } from '../types/GridField.js';
import type { ValidResult } from '../types/ValidResult.js';
/**
 * string validator
 *
 * @param {string} value
 * @param {FieldItem} field
 * @returns {(ValidResult | boolean)}
 */
export declare const stringValidator: (value: string, field: FieldItem, rowItem: any, gridConfig: Config) => ValidResult | null;
