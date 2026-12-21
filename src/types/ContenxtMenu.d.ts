import type { OptionCallback } from './Common';
import type { ExportFileOptions } from '@/export/exportGridFile';

/**
 * context menu
 *
 * @export
 * @interface ContextMenuOptions
 * @typedef {ContextMenuOptions}
 */
export interface ContextMenuOptions {
  /**
   * click before
   *
   */
  beforeActivate: OptionCallback;
  /**
   * 컨텍스트 메뉴를 열 때마다 호출해 비활성화할 항목을 반환한다.
   *
   * 반환값은 `{ key, depth? }` 또는 key 문자열의 배열이다. depth(최상위 0)를 생략하면 같은 key 의 모든 단계 항목에 적용한다.
   * 이전에 비활성화한 항목은 다음 오픈 때 복원된다.
   */
  disableItem: OptionCallback;
  /**
   * click callback
   */
  callback: OptionCallback;
  /**
   * context mene items
   */
  items: ContextMenuItem[];

  /**
   * enable header
   */
  enabledHeader: boolean;
}

/**
 * context menu item
 *
 * @export
 * @interface ContextMenuItem
 * @typedef {ContextMenuItem}
 */
export interface ContextMenuItem {
  /**
   * context menu header
   *
   * @type {?string}
   */
  header?: string;

  /**
   * 항목 키. copy는 선택 영역 복사, exportFile의 하위 excel(xlsx)·csv·pdf·json은 파일 다운로드.
   *
   * @type {?string}
   */
  key?: string;
  /** exportFile 부모 또는 형식별 하위 항목의 다운로드 옵션. 하위 항목이 우선한다. */
  exportOptions?: ExportFileOptions;
  /**
   * click disabled
   */
  disabled?: boolean;
  /**
   * hotkey
   */
  hotkey?: string;
  /**
   * context menu label
   */
  label?: string;
  /**
   * checkbox
   */
  checkbox?: boolean;
  /**
   * checkbox 항목의 초기 체크 여부
   */
  checked?: boolean;

  /**
   * click callback
   *
   * @type {?OptionCallback}
   */
  callback?: OptionCallback;

  /**
   * item style class
   *
   * @type {?string}
   */
  itemClass?: string | OptionCallback;

  /**
   * 구분선
   *
   * @type {?boolean}
   */
  divider?: boolean;
  /**
   * children
   *
   * @type {ContextMenuItem[]}
   */
  children?: ContextMenuItem[];
}
