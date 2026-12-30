import type { OptionCallback, ValuesInfo } from '@t/Common';
import type { RegexpType } from '@/constants';
import type { ExportFileOptions } from '@/export/exportGridFile';

/**
 * Renderer info
 *
 * @interface RendererInfo
 * @typedef {RendererInfo}
 */
export interface RendererInfo {
  /**
   * Renderer type
   */
  type: string;

  /**
   * Renderer variant.
   *
   * Used to apply a predefined renderer style such as
   * `round`, `box`, `outline`, etc.
   */
  variant?: string;

  /**
   * Click callback
   */
  click?: OptionCallback;
}

/**
 * view renderer
 *
 * @interface ViewRendererInfo
 * @typedef {ViewRendererInfo}
 * @extends {RendererInfo}
 */
export interface ViewRendererInfo extends RendererInfo {
  /**
   * Tooltip text
   */
  tooltip?: string;

  /**
   * Reference value
   */
  refValue?: OptionCallback | any;

  rule?: {
    // 규칙
    minLength: number; // 3
    maxLength: number; // 100
    minimum: number;
    maximum: number;
  };

  /** switch: 켜짐으로 볼 값. 기본값은 true 이다. */
  trueValue?: string | boolean;
  /** switch: 꺼짐으로 볼 값. 기본값은 false 이다. */
  falseValue?: string | boolean;
  /** switch: 값을 label 로 표시할지 여부 */
  showLabel?: boolean;
}

/**
 * autocomplete edit renderer 옵션
 *
 * @interface AutocompleteOptions
 * @typedef {AutocompleteOptions}
 */
export interface AutocompleteOptions {
  /** 추천 목록을 보여 주기 시작하는 글자 수. 0 이면 빈 값에서도 보여 준다. 기본값은 1 이다. */
  minLength?: number;
  /** 추천 목록에 보여 줄 최대 개수. 기본값은 20 이다. */
  maxItems?: number;
  /** 목록 콜백(listItem.list 가 함수)을 부르기 전에 기다리는 시간(ms). 기본값은 200 이다. */
  delay?: number;
  /** 목록에 있는 값만 허용할지 여부. listItem.list 가 배열일 때만 검사한다. 기본값은 false 이다. */
  strict?: boolean;
}

export interface EditRendererInfo extends RendererInfo {
  /** dependent: 첫 번째로 일치하는 조건의 편집기를 사용한다. */
  cases?: Array<{
    condition: (info: { item: any; field: import('./GridField').FieldItem }) => boolean;
    renderer: EditRendererInfo;
  }>;
  /** dependent: 일치하는 조건이 없으면 사용한다. 기본값은 text이다. */
  fallback?: EditRendererInfo;
  /** exportFile 버튼 문구. 생략하면 다국어 메시지 'export.download'를 사용한다. */
  downloadLabel?: string;
  /** exportFile: listItem 값으로 excel(xlsx), csv, json, pdf를 사용한다. */
  exportOptions?: ExportFileOptions;
  customOptions?: any;
  required?: boolean; // true // 필수 여부
  regexpType?: RegexpType; // 정규식 타입
  rule?: {
    // 규칙
    minLength: number; // 3
    maxLength: number; // 100
    minimum: number;
    exclusiveMinimum: boolean;
    maximum: number;
    exclusiveMaximum: boolean;
  };
  different?: {
    // field 값이 다른지 비교
    field: string;
    message: string;
  };
  identical?: {
    // field 값이 같은지 비교
    field: string;
    message: string;
  };

  // 기본값
  defaultValue?: string;

  // dropdown, radio, checkbox, autocomplete
  // autocomplete: list 가 함수이면 `list({ ...cellInfo, keyword }, callback)` 으로 입력어를 넘겨 받는다.
  listItem?: ValuesInfo;

  /** autocomplete: 추천 목록 동작 */
  autocomplete?: AutocompleteOptions;

  // custom validator
  validator?: OptionCallback;

  //  입력값 변경시 체크 function
  change?: OptionCallback;

  // checkbox, Switch true or false 값
  trueValue?: string | boolean;
  falseValue?: string | boolean;

  // label 보이기 여부
  showLabel?: boolean;

  // icon style class
  iconStyle?: string;

  // icon type
  icon?: string;
}
