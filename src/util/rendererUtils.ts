import type { EventManager } from '@/event/EventManager';
import type { OptionCallback } from '@/types/Common';
import { ALL_SELECT_VALUE } from '@/constants';
import { SELECTED_STYLE_CLASS } from '@/constantStyles';
import { addClass, removeClass } from './styleUtils';
import { isString, stringSplit } from './utils';

/**
 * 선택형 컴포넌트(Select, Checkbox, Radio 등)에서 사용할 옵션을 정규화한다.
 *
 * - 문자열 배열인 경우 `{ valueKey, labelKey }` 형태의 객체 배열로 변환한다.
 * - 객체 배열인 경우 그대로 사용한다.
 * - value를 key, label을 value로 하는 조회용 Map을 함께 생성한다.
 *
 * @param list 옵션 목록 (string[] 또는 object[])
 * @param labelKey 옵션 라벨에 사용할 속성명
 * @param valueKey 옵션 값에 사용할 속성명
 * @returns 정규화된 옵션 목록과 value-label 조회 Map
 *
 * @example
 * normalizeChoiceOptions(['A', 'B'], 'label', 'value')
 * // {
 * //   list: [
 * //     { value: 'A', label: 'A' },
 * //     { value: 'B', label: 'B' }
 * //   ],
 * //   map: Map { 'A' => 'A', 'B' => 'B' }
 * // }
 *
 * @example
 * normalizeChoiceOptions(
 *   [
 *     { id: '1', name: 'Apple' },
 *     { id: '2', name: 'Orange' }
 *   ],
 *   'name',
 *   'id'
 * )
 * // {
 * //   list: [
 * //     { id: '1', name: 'Apple' },
 * //     { id: '2', name: 'Orange' }
 * //   ],
 * //   map: Map { '1' => 'Apple', '2' => 'Orange' }
 * // }
 */
export function normalizeChoiceOptions(list: any[], labelKey: string, valueKey: string) {
  const valueLabelMap = new Map<string, any>();
  const isStringValue = isString(list[0]);
  const newList = [];
  for (const item of list) {
    let val: string;
    let label: string;

    if (isStringValue) {
      val = item;
      label = item;
      const newItem: any = {};
      newItem[valueKey] = item;
      newItem[labelKey] = item;

      newList.push(newItem);
    } else {
      val = item?.[valueKey] ?? '';
      label = item?.[labelKey] ?? '';
      newList.push(item);
    }
    valueLabelMap.set(val, label);
  }

  return { list: newList, map: valueLabelMap };
}

/**
 * 요소에 focusout 이벤트를 등록하여 포커스를 잃으면 자동으로 숨김 처리한다.
 *
 * 드롭다운, 팝업 메뉴 등 포커스 기반 UI 컴포넌트에서 사용하며,
 * 기존에 등록된 focusout 이벤트를 제거한 후 새 이벤트를 등록한다.
 *
 * @param element - 자동 숨김 처리를 적용할 HTML 요소
 * @param eventManager - 이벤트 등록/해제를 관리하는 EventManager 인스턴스
 */
export function bindHideOnBlur(element: HTMLElement, eventManager: EventManager, callback?: OptionCallback) {
  element.tabIndex = 0;
  element.focus();
  eventManager.off(element, 'focusout');
  eventManager.on({ el: element, type: 'focusout' }, (_e: UIEvent) => {
    element.style.display = 'none';
    if (callback) {
      callback();
    }
  });
}

/**
 * 배열 내 객체의 특정 키 값을 기준으로 중복 항목을 제거한다.
 *
 * 동일한 valueKey 값을 가진 객체가 여러 개 존재하는 경우
 * 처음 등장한 객체만 유지하고 이후 중복 객체는 제외한다.
 *
 * @param list - 중복 제거 대상 객체 배열
 * @param valueKey - 중복 여부를 판단할 객체의 키 이름
 * @returns 중복이 제거된 새로운 배열
 */
export function uniqueListItem(list: any[], valueKey: string) {
  const seen = new Set();

  const uniqueArr = list.filter((item) => {
    if (seen.has(item[valueKey])) return false;
    seen.add(item[valueKey]);
    return true;
  });
  return uniqueArr;
}

/**
 * 드롭다운 선택 상태를 갱신한다.
 *
 * @param selectedValues 현재 선택된 값 목록
 * @param clickedValue 사용자가 클릭한 값
 * @param isMultiple 다중 선택 여부
 * @param enabledValues 선택 가능한 값 목록(비활성 항목 제외)
 * @returns 갱신된 선택 값 목록
 */
export function updateSelectValues(
  selectedValues: any[],
  clickedValue: string,
  isMultiple: boolean,
  enabledValues: any[],
  required: boolean,
): any[] {
  // Single Select
  if (!isMultiple) {
    if (required) {
      return [clickedValue];
    }

    return selectedValues.includes(clickedValue) ? [] : [clickedValue];
  }

  // 전체 선택 클릭
  if (clickedValue === ALL_SELECT_VALUE) {
    return selectedValues.includes(ALL_SELECT_VALUE) ? [] : [ALL_SELECT_VALUE];
  }

  const enabledSet = new Set(enabledValues);
  const hasAll = enabledSet.has(ALL_SELECT_VALUE);

  // 현재 유효한 선택값
  const nextValues = selectedValues.includes(ALL_SELECT_VALUE)
    ? enabledValues.filter((value) => value !== ALL_SELECT_VALUE)
    : selectedValues.filter((value) => enabledSet.has(value));

  const index = nextValues.indexOf(clickedValue);

  if (index >= 0) {
    nextValues.splice(index, 1);
  } else {
    nextValues.push(clickedValue);
  }

  // 전체 선택 여부 확인
  const selectableCount = hasAll ? enabledValues.length - 1 : enabledValues.length;

  if (nextValues.length === selectableCount) {
    return hasAll ? [ALL_SELECT_VALUE] : [...nextValues];
  }

  return nextValues;
}

/**
 * 드롭다운 아이템의 선택 상태를 갱신한다.
 *
 * @param dropdownElement 드롭다운 컨테이너
 * @param listItems 드롭다운 데이터 목록
 * @param values 현재 선택된 값 목록
 * @param valueKey 값 필드명
 * @param isAll 전체 선택 여부
 */
export function updateDropdownSelection(
  dropdownElement: HTMLElement,
  listItems: any[],
  values: any[],
  valueKey: string,
  isAll: boolean,
): void {
  // 전체 선택
  if (isAll) {
    addClass(dropdownElement.querySelectorAll('.dg-dropdown-item:not(.disabled)'), SELECTED_STYLE_CLASS);
    return;
  }

  // 기존 선택 상태 제거
  removeClass(dropdownElement.querySelectorAll(`.dg-dropdown-item.${SELECTED_STYLE_CLASS}`), SELECTED_STYLE_CLASS);

  const selectedSet = new Set(values);

  for (let i = 0; i < listItems.length; i++) {
    if (!selectedSet.has(listItems[i][valueKey])) {
      continue;
    }

    dropdownElement
      .querySelector<HTMLElement>(`.dg-dropdown-item[data-index="${i}"]`)
      ?.classList.add(SELECTED_STYLE_CLASS);
  }
}

/** 드롭다운에서 키보드로 가리키는 목록 항목 class */
const DROPDOWN_ACTIVE_CLASS = 'dg-active';

/**
 * 드롭다운 이동 키(ArrowUp·ArrowDown·Home·End)로 옮겨 갈 목록 index 를 구한다. disabled 항목은 건너뛴다.
 *
 * @param listItems 드롭다운 데이터 목록
 * @param activeIndex 현재 활성 index(-1: 없음)
 * @param code keydown event code
 * @returns 이동할 index(옮길 곳이 없으면 현재 index). 이동 키가 아니면 null
 */
export function getDropdownMoveIndex(listItems: any[], activeIndex: number, code: string): number | null {
  const lastIndex = listItems.length - 1;
  let startIndex: number;
  let step: number;

  switch (code) {
    case 'ArrowDown':
      startIndex = activeIndex + 1;
      step = 1;
      break;
    case 'ArrowUp':
      startIndex = activeIndex < 0 ? lastIndex : activeIndex - 1;
      step = -1;
      break;
    case 'Home':
      startIndex = 0;
      step = 1;
      break;
    case 'End':
      startIndex = lastIndex;
      step = -1;
      break;
    default:
      return null;
  }

  for (let idx = startIndex; idx >= 0 && idx <= lastIndex; idx += step) {
    if (!listItems[idx].disabled) return idx;
  }

  return activeIndex;
}

/**
 * 드롭다운에서 키보드로 가리키는 항목을 표시한다.
 *
 * @param dropdownElement 드롭다운 컨테이너
 * @param index 목록 index(-1: 활성 항목 없음)
 * @param scroll 활성 항목이 보이도록 목록을 스크롤할지 여부
 */
export function setDropdownActiveItem(dropdownElement: HTMLElement, index: number, scroll = true): void {
  removeClass(dropdownElement.querySelectorAll(`.dg-dropdown-item.${DROPDOWN_ACTIVE_CLASS}`), DROPDOWN_ACTIVE_CLASS);

  if (index < 0) return;

  const itemElement = dropdownElement.querySelector<HTMLElement>(`.dg-dropdown-item[data-index="${index}"]`);

  if (!itemElement) return;

  itemElement.classList.add(DROPDOWN_ACTIVE_CLASS);

  if (scroll) {
    itemElement.scrollIntoView?.({ block: 'nearest' });
  }
}

export function getLabelsByValue(
  value: string | string[] | number | number[],
  valueDelimiter: string,
  valueLabelMap: Map<string, any>,
): string[] {
  const values = isString(value) ? stringSplit(value || '', valueDelimiter) : Array.isArray(value) ? value : [value];

  const valueSet = new Set(values.map(String));

  // 전체 선택인 경우 모든 라벨 반환
  if (valueSet.has(ALL_SELECT_VALUE)) {
    return [...valueLabelMap.values()];
  }

  const labels: string[] = [];

  for (const val of valueSet) {
    const label = valueLabelMap.get(val);

    if (label !== undefined) {
      labels.push(label);
    }
  }

  return labels;
}

/**
 * switch 슬라이더 요소를 얻는다. 없으면 만들어 붙인다.
 * 편집용·보기용 switch renderer 가 같은 모양을 쓰도록 구조 생성을 한곳에 둔다.
 *
 * @param element 셀 renderer 요소
 * @param showLabel label 표시 여부
 * @returns 슬라이더 요소와 이번 호출에서 새로 만들었는지 여부
 */
export function ensureSwitchSlider(element: HTMLElement, showLabel: boolean): { slider: HTMLElement; created: boolean } {
  let slider = element.firstElementChild as HTMLElement;

  if (slider) return { slider, created: false };

  slider = document.createElement('div');
  slider.className = 'dg-slider';

  if (showLabel) {
    const label = document.createElement('span');
    label.className = 'dg-slider-label';
    slider.appendChild(label);
  }

  element.appendChild(slider);

  return { slider, created: true };
}

/**
 * switch 슬라이더의 켜짐 상태와 label 을 반영한다.
 *
 * @param slider 슬라이더 요소
 * @param checked 켜짐 여부
 * @param label 표시할 label. 생략하면 label 을 바꾸지 않는다.
 */
export function updateSwitchSlider(slider: HTMLElement, checked: boolean, label?: string) {
  if (label !== undefined) {
    const labelElement = slider.querySelector('.dg-slider-label');
    if (labelElement) labelElement.textContent = label;
  }

  slider.classList.toggle('dg-checked', checked);
}
