import type { OptionCallback } from './Common';
import type { EditRendererInfo } from './RendererInfo';
import type { HorizontalRegion } from '../constants.js';
import type { ToolBarRenderer } from '../renderer/ToolBarRenderer.js';

/**
 * ToolbarLayout info
 *
 * @interface ToolbarLayout
 * @typedef {ToolbarLayout}
 */
export interface ToolbarLayout {
  position: HorizontalRegion;
  children: ToolbarFieldItem[];
  height?: number;
  width?: number;
}

/**
 *toolbar field
 */
export interface ToolbarFieldItem {
  placeholder?: string;
  defaultValue?: any;
  gap?: number | number[];

  /**
   * 구분선 추가 여부
   */
  divider?: true;
  /**
   * item name
   */
  name: string;
  /**
   * label
   */
  label?: string;
  /**
   * 값 width
   */
  width: string | number;

  /**
   * renderer class
   */
  rendererClassName?: OptionCallback | string;

  /**
   * render type. 문자열이면 해당 type 의 기본 설정을 쓴다(예: 'search')
   */
  renderer: EditRendererInfo | string;
  /**
   * 값 변경시 callback
   */
  change?: OptionCallback;

  click?: OptionCallback;

  search?: OptionCallback;

  /**
   * field unique id
   */
  $uid: string;

  $renderer: ToolBarRenderer;

  $width: number;

  // 보이기 여부
  condition?: ToolbarCondition;
}

/**
 * 내부에서 쓰는 toolbar field.
 * 문자열로 받은 renderer 를 생성 시점에 객체로 바꾸므로 renderer 는 항상 EditRendererInfo 이다.
 */
export interface ResolvedToolbarFieldItem extends Omit<ToolbarFieldItem, 'renderer'> {
  renderer: EditRendererInfo;
}

/**
 * 내부에서 쓰는 toolbar layout. children 이 정규화된 field 이다.
 */
export interface ResolvedToolbarLayout extends Omit<ToolbarLayout, 'children'> {
  children: ResolvedToolbarFieldItem[];
}

/**
 * 상태 체크 정보
 *
 * @export
 * @interface ConditionInfo
 * @typedef {ConditionInfo}
 */
export interface ToolbarCondition {
  visible?: boolean | OptionCallback;
  disabled?: boolean | OptionCallback;
}
