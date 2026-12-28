import type { CellInfo, Config, HeaderCellInfo, ScrollInfo } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';

import type { GridOptions } from '@t/GridOptions';
import type { EditRendererInfo } from '@t/RendererInfo';
import type { ScrollDirectionY } from '@/constants';
import { isMouseMoved, parseClipboard } from '@daracl/core/utils';
import { ItemStatusMap, ROW_FIELD, ScrollDirectionXMap, SelectionModeMap } from '@/constants';
import { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import { ScrollDirectionYMap } from '../constants';
import { intValue, isArray, isNumber, isString, stringSplit } from './utils';

export { isMouseMoved, parseClipboard };

/**
 * 왼쪽 고정 컬럼 여부 체크.
 *
 * @param {Config} cfg
 * @param {number} idx
 * @returns {boolean}
 */
export const isFixedLeftPostion = (cfg: Config, idx: number): boolean => {
  return idx < cfg.fixedLeftIndex;
};

/**
 * 오른쪽 고정 컬럼 여부 체크.
 *
 * @param {Config} cfg
 * @param {number} idx
 * @returns {boolean}
 */
export const isFixedRightPostion = (cfg: Config, idx: number): boolean => {
  return cfg.fixedRightIndex > 0 && idx >= cfg.fixedRightIndex;
};

/**
 * field가 속한 고정 영역(left/center/right).
 *
 * @param {Config} cfg
 * @param {FieldItem} field
 * @returns {'left' | 'center' | 'right'}
 */
export const getFieldRegion = (cfg: Config, field: FieldItem): 'left' | 'center' | 'right' => {
  if (cfg.fieldHeaderGroup.leafLeft.includes(field)) {
    return 'left';
  }

  return cfg.fieldHeaderGroup.leafRight.includes(field) ? 'right' : 'center';
};

/**
 * is multiple selection mode
 *
 * @type {string} selection mode
 */
export const isMultipleSelectionMode = (selectionMode: string): boolean => {
  return selectionMode === SelectionModeMap.multiRow || selectionMode === SelectionModeMap.multiCell;
};

export const isSingleSelectionMode = (selectionMode: string): boolean => {
  return selectionMode === SelectionModeMap.cell || selectionMode === SelectionModeMap.row;
};

export const isMultipleCellSelectionMode = (selectionMode: string): boolean => {
  return selectionMode === SelectionModeMap.multiCell;
};

/**
 * row selection check
 *
 * @param {string} selectionMode mode
 * @returns {boolean}
 */
export const isRowSelectionMode = (selectionMode: string): boolean => {
  return selectionMode === SelectionModeMap.multiRow || selectionMode === SelectionModeMap.row;
};

/**
 * cell selection check
 * @param selectionMode  selection mode
 * @returns boolean cell selection 여부
 */
export const isCellSelectionMode = (selectionMode: string): boolean => {
  return selectionMode === SelectionModeMap.multiCell || selectionMode === SelectionModeMap.cell;
};

/**
 * cell 정보 얻기
 *
 * @param {Config} cfg 설정 정보
 * @param {HTMLElement} cellElement cell element
 * @returns {{ r: any; c: any; rowItemIdx: any; rowItem: any; field: FieldItem; }}
 */
export const getCellInfo = (cfg: Config, cellElement: HTMLElement): CellInfo => {
  const posInfo = getCellPosition(cellElement);
  const rowIndex = cfg.scroll.startIdx + posInfo.r;
  const col = posInfo.c;
  const viewItem = cfg.dataManager.getViewItems()[rowIndex];
  return {
    r: posInfo.r,
    c: col,
    rowIndex,
    field: cfg.currentFields[posInfo.c],
    item: cfg.dataManager.getRowItem(viewItem.id),
    viewItem,
  };
};

/**
 * grid postion
 *
 * @param {HTMLElement} cellElement cell element
 * @returns {{ r: number; c: number; }}
 */
export const getCellPosition = (cellElement: HTMLElement) => {
  const posInfo = (getCellPositionAttr(cellElement) ?? '').split(',');

  return {
    r: intValue(posInfo[0]),
    c: intValue(posInfo[1]),
  };
};

export const getCellPositionAttr = (cellElement: HTMLElement) => {
  return cellElement.dataset.cellPosition;
};

/**
 * header cell 정보 얻기
 *
 * @param {Config} cfg 설정 정보
 * @param {HTMLElement} cellElement cell element
 * @returns {c: number; field: FieldItem; }
 */
export const getHeaderCellInfo = (cfg: Config, cellElement: HTMLElement): HeaderCellInfo => {
  const col = getHeaderCellPosition(cellElement);

  return {
    c: col,
    field: cfg.currentFields[col],
  };
};

export const getHeaderResizeCellInfo = (cfg: Config, cellElement: HTMLElement): HeaderCellInfo => {
  const col = intValue(cellElement.dataset.resizeIdx ?? '-1');

  return {
    c: col,
    field: cfg.currentFields[col],
  };
};

/**
 * cell element
 * @param cellElement cell element
 * @returns
 */
export const getHeaderCellPosition = (cellElement: HTMLElement) => {
  return intValue(cellElement.dataset.headerCellPosition ?? '-1');
};

/**
 * text width
 *
 * @param {Config} cfg Config
 * @param {string} text text
 * @returns {*}
 */
export const getTextWidth = (cfg: Config, text: string, padding = 10) => {
  if (!text) return padding;
  const metrics = cfg.canvasContext?.measureText(text);
  return (metrics?.width ?? 0) + padding;
};

/**
 * max column width
 *
 * @param {Config} cfg config
 * @param {GridOptions} opts grid option
 * @param {FieldItem} field field item
 * @returns {number} max width size
 */
export const getMaxColumnSize = (cfg: Config, opts: GridOptions, field: FieldItem): number => {
  const dataManager = cfg.dataManager;
  const items = dataManager.getViewItems();
  const maxWidth = opts.header.resize.maxWidth;
  let returnMaxWidth = 0;

  const startIdx = cfg.scroll.startIdx;
  const measurement = new ColumnWidthMeasurement();
  const context = cfg.canvasContext;
  const originalFont = context?.font;
  try {
    for (let i = startIdx, len = Math.min(items.length, cfg.dataInfo.rowLength, startIdx + 100); i < len; i++) {
      const width = field.$renderer.measureContentWidth(cfg, dataManager.getRowItem(items[i].id), i, measurement);
      returnMaxWidth = Math.max(returnMaxWidth, width);
      if (maxWidth > 0 && returnMaxWidth >= maxWidth) return maxWidth;
    }
    return Math.ceil(Math.max(returnMaxWidth, measurement.measure(maxWidth)));
  } finally {
    if (context && originalFont !== undefined && context.font !== originalFont) context.font = originalFont;
  }
};

/**
 * 스크롤 left postion -> 그리드 센터 포지션 값으로 변환.
 *
 * @param cfg 그리드 설정 정보
 * @param scrollLeft scroll left 값
 * @returns {number}
 */
export const getCenterContentLeft = (cfg: Config, scrollLeft: number): number => {
  if (scrollLeft < 1) {
    return 0;
  }
  return (
    (cfg.dimensions.mainCenterOverWidth * ((scrollLeft / (cfg.scroll.hTrackWidth - cfg.scroll.hThumbWidth)) * 100))
    / 100
  );
};

/**
 * 센터 포지션 값 - > 스크롤 left postion
 *
 * @param {Config} cfg 그리드 설정 정보
 * @param {number} centerGridLeft center content left 값
 * @returns {number}
 */
export const getHorizontalScrollPosition = (cfg: Config, centerGridLeft: number, direction?: string): number => {
  if (centerGridLeft < 1) {
    return 0;
  }

  if (cfg.dimensions.mainCenterOverWidth <= 0) {
    return 0;
  }

  let left;
  if (direction === ScrollDirectionXMap.RIGHT) {
    left = centerGridLeft - cfg.dimensions.mainCenterViewWidth;
  } else {
    left = centerGridLeft - 2;
  }

  return ((left / cfg.dimensions.mainCenterOverWidth) * 100 * (cfg.scroll.hTrackWidth - cfg.scroll.hThumbWidth)) / 100;
};

/**
 * 센터 포지션 값 -> 스크롤 left postion (getCenterContentLeft 의 정확한 역변환).
 * 스크롤을 다시 계산할 때 쓴다. getHorizontalScrollPosition 은 컬럼 이동용 보정(-2px)이 있어
 * 재계산에 쓰면 계산할 때마다 콘텐츠가 왼쪽으로 밀린다.
 *
 * @param {Config} cfg 그리드 설정 정보
 * @param {number} centerGridLeft center content left 값
 * @returns {number}
 */
export const getScrollLeftByCenterLeft = (cfg: Config, centerGridLeft: number): number => {
  const overWidth = cfg.dimensions.mainCenterOverWidth;
  if (centerGridLeft <= 0 || overWidth <= 0) {
    return 0;
  }

  return (Math.min(centerGridLeft, overWidth) / overWidth) * (cfg.scroll.hTrackWidth - cfg.scroll.hThumbWidth);
};

/**
 * input field check
 * @param tagName html tag name
 * @returns
 */
export const isInputField = (tagName: string): boolean => {
  return tagName.search(/(input|select|textarea)/i) > -1;
};

export const getOverCellPosition = (cellInfo: CellInfo): string => {
  return `${cellInfo.r}_${cellInfo.c}_${cellInfo.rowIndex}`;
};

/**
 * get mouse darg vertical postion
 *
 * @param {Config} cfg 설정
 * @param {number} moveY 마우스 move position
 * @param {number} rowHeight row height
 * @param {CellInfo} startCellInfo start cell 정보
 * @param {number} _t grid top position
 * @param {number} _b grid bottom position
 * @returns {{ scrollDirectionY: string; rowIdx: number;, viewRowIdx: number; }}
 */
export const dragVerticalMovePosition = (
  cfg: Config,
  moveY: number,
  rowHeight: number,
  startCellInfo: CellInfo,
  _t: number,
  _b: number,
) => {
  const scroll = cfg.scroll;
  const dataInfo = cfg.dataInfo;

  const startIdx = scroll.startIdx;
  const insideViewRow = scroll.insideViewRow;
  const viewRow = scroll.viewRow;
  const rowLength = dataInfo.rowLength;

  let scrollDirectionY: ScrollDirectionY | null = null;
  let rowIdx = -1;

  // 위
  if (moveY < _t) {
    if (startIdx > 0) {
      scrollDirectionY = ScrollDirectionYMap.UP;
      rowIdx = startIdx - 1;
    } else {
      rowIdx = 0;
    }

    return { scrollDirectionY, rowIdx, viewRowIdx: 0 };
  }

  // 아래
  if (moveY > _b) {
    if (startIdx + insideViewRow < rowLength) {
      scrollDirectionY = ScrollDirectionYMap.DOWN;
      rowIdx = startIdx + insideViewRow + 1;
    } else {
      rowIdx = rowLength - 1;
    }

    return { scrollDirectionY, rowIdx, viewRowIdx: insideViewRow };
  }

  // 내부 영역
  const relativeY = moveY - _t;

  // division 제거 → 곱셈 사용
  const invRowHeight = 1 / rowHeight;
  const viewRowIdx = (relativeY * invRowHeight) | 0;
  // | 0 은 floor보다 빠름 (양수 전제)

  if (viewRowIdx < viewRow) {
    rowIdx = startIdx + viewRowIdx;
  } else if (rowLength > 0) {
    // body 안쪽이지만 데이터 행 아래 빈 영역이면 화면에 그려진 마지막 데이터 행을 반환
    rowIdx = Math.min(startIdx + Math.min(viewRowIdx, viewRow - 1), rowLength - 1);
  }

  return { scrollDirectionY, rowIdx, viewRowIdx };
};

/**
 * 마우스 drag 시 좌우 스크롤 이동 처리
 *
 * @private
 * @param {Config} cfg config
 * @param {number} moveX drag move x
 * @param {number} positionX grid left position
 * @param {number} _l  left end position
 * @param {number} _r right start position
 @param {number} _beforeEndCol 이전 마지막 col
 * @returns {{ scrollDirectionX: string; overCell: number; }}
 */
export const dragHorizontalMovePosition = (
  cfg: Config,
  moveX: number,
  positionX: number,
  _l: number,
  _r: number,
  _beforeEndCol: number,
) => {
  let scrollDirectionX = null;
  let overCell = -1;

  const currentFields = cfg.currentFields;
  const totalCells = currentFields.length;

  const startCol = cfg.selection.startCell.startCol;

  let startCellIdx = 0;
  let endCellIdx = totalCells;

  let centerMovePageX = 0;
  let contentLeftVal = 0;

  const { fixedLeftIndex, fixedRightIndex } = cfg;
  if (moveX < _l) {
    // 왼쪽으로 드래그
    centerMovePageX = moveX - positionX;
    endCellIdx = fixedLeftIndex;

    scrollDirectionX = ScrollDirectionXMap.LEFT;
  } else if (moveX > _r) {
    // 오른쪽으로 드래그
    startCellIdx = fixedRightIndex;

    if (startCellIdx > 0) {
      centerMovePageX = moveX - _r;
    } else {
      overCell = totalCells - 1;
    }

    scrollDirectionX = ScrollDirectionXMap.RIGHT;
  } else {
    // 중앙 영역
    centerMovePageX = moveX - _l;
    startCellIdx = fixedLeftIndex;
    contentLeftVal = getCenterContentLeft(cfg, cfg.scroll.left);
  }

  if (!(startCellIdx < 1 && scrollDirectionX === ScrollDirectionXMap.RIGHT)) {
    if (centerMovePageX <= 0) {
      overCell = 0;
    } else if (overCell === -1) {
      let leftSum = 0;
      let passedContentLeft = false;

      for (let i = startCellIdx; i < endCellIdx; i++) {
        const colWidth = currentFields[i].$width;
        leftSum += colWidth;

        if ((contentLeftVal <= 0 || passedContentLeft) && leftSum > centerMovePageX) {
          overCell = i;
          break;
        }

        if (!passedContentLeft && leftSum >= contentLeftVal) {
          passedContentLeft = true;
          leftSum = contentLeftVal > 0 && leftSum > contentLeftVal ? leftSum - contentLeftVal : leftSum;
        }
      }

      if (overCell === -1 && leftSum < centerMovePageX) {
        overCell = endCellIdx;
      }
    }
  }

  if (
    (scrollDirectionX === ScrollDirectionXMap.LEFT && (isFixedLeftPostion(cfg, startCol) || cfg.scroll.left === 0))
    || (scrollDirectionX === ScrollDirectionXMap.RIGHT
      && (isFixedRightPostion(cfg, startCol)
        || totalCells - (fixedRightIndex > 0 ? totalCells - fixedRightIndex : 0) - 1 === cfg.scroll.insideEndCol))
  ) {
    scrollDirectionX = null;
  }

  overCell = Math.max(overCell, cfg.dataInfo.startCol);

  return { scrollDirectionX, overCell };
};

/**
 * create new item
 *
 * @param {FieldItem[]} fields field items
 * @param {number} [createCount=1] create count
 * @returns {any[]} result
 */
export const createNewItems = (fields: FieldItem[], createCount = 1): any[] => {
  const len = fields.length;

  const result = [];
  for (let i = 0; i < createCount; i++) {
    const newItem: any = {};
    newItem[ROW_FIELD.CUD] = ItemStatusMap.CREATE;
    for (let j = 0; j < len; j++) {
      const field = fields[j];
      newItem[field.name] = field.defaultValue ?? '';
    }

    result.push(newItem);
  }

  return result;
};
/**
 * 체크박스 상태(mode)를 반환합니다.
 *
 * @param checkLength - 체크된 항목의 수
 * @param itemLength - 전체 항목 수
 * @returns "all" (전체 선택), "partial" (일부 선택), "none" (선택 없음)
 */
export const getCheckboxMode = (checkLength: number, itemLength: number) => {
  if (checkLength === 0) return 'none';
  if (checkLength === itemLength) return 'all';
  return 'partial';
};

export const isImageType = (type: string) => {
  return type === 'image';
};

/**
 * list item value key
 *
 * @export
 * @param {EditRendererInfo} rendererInfo renderer info
 * @returns {string} value key
 */
export const valuesValueKey = (rendererInfo: EditRendererInfo): string => {
  return rendererInfo?.listItem?.valueField ?? 'value';
};

/**
 * list item label key
 *
 * @export
 * @param {EditRendererInfo} rendererInfo renderer info
 * @returns {string} label key
 */
export const valuesLabelKey = (rendererInfo: EditRendererInfo): string => {
  return rendererInfo?.listItem?.labelField ?? 'label';
};

const TEMPLATE_REGEX = /\{\{([A-Za-z0-9_.]*)\}\}/g;
export const valuesLabelValue = (label: string, val: any) => {
  let replaceFlag = false;
  const resultValue = label.replace(TEMPLATE_REGEX, (match, key) => {
    replaceFlag = true;
    return val[key] || '';
  });

  if (replaceFlag) {
    return resultValue;
  }

  return val[label] || '';
};

/**
 * get height option value first value
 *
 * @export
 * @param {(number | number[] | undefined)} heightOption  height option value
 * @param {number} _defaultHeight default height
 * @returns {{ height: number; heights: {}; }}
 */
export const heightOptionValue = (heightOption: number | number[] | undefined, _defaultHeight: number) => {
  let height: number;
  let heights: number[] = [];
  if (isArray(heightOption) && heightOption.length > 0) {
    height = heightOption[0];
    heights = heightOption;
  } else {
    height = !isNumber(heightOption) ? 28 : heightOption;
  }

  return { height, heights };
};

/**
 * 배열 아이템 이동
 *
 * @param {any[]} array 이동할 배열
 * @param {number} fromIndex 이동할 아이템의 현재 인덱스
 * @param {number} toIndex 이동할 아이템의 새로운 인덱스
 * @returns {any[]} 이동된 아이템이 반영된 새로운 배열
 */
export const moveItem = (array: any[], fromIndex: number, toIndex: number): any[] => {
  const item = array.splice(fromIndex, 1)[0];
  array.splice(toIndex, 0, item);
  return array;
};

/**
 *  배열이 연속된 숫자로 이루어져 있는지 확인
 *
 * @param arr 확인할 숫자 배열
 * @returns {boolean} 배열이 연속된 숫자로 이루어져 있으면 true, 그렇지 않으면 false
 */
export const isSequential = (arr: number[]): boolean => {
  const set = new Set(arr);
  if (set.size !== arr.length) return false;

  const min = Math.min(...arr);
  const max = Math.max(...arr);

  return max - min + 1 === arr.length;
};

/*
 * 셀 값 이스케이프 처리
 * - 셀 값에 줄바꿈(\n, \n\r)이나 탭(\t)이 포함된 경우, 값 전체를 큰따옴표로 감싸고, 기존의 큰따옴표는 두 개로 이스케이프 처리
 * - 예: Hello\nWorld -> "Hello\nWorld", She said "Hi" -> "She said ""Hi"""
 */
export const escapeCellValue = (value: any) => {
  if (typeof value !== 'string') return value;

  const hasSpecial = /["\n\r\t]/.test(value);

  if (hasSpecial) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
};

/**
 * 필드의 편집 가능 여부를 반환
 *
 * @param cfg Grid 설정 정보
 * @param field 편집 가능 여부를 확인할 필드 정보
 * @returns 편집 가능 여부
 */
/**
 * 삭제 표시(soft 삭제)된 행인지 여부. 삭제 표시 행은 값을 편집할 수 없다.
 *
 * @param item row item
 * @returns 삭제 표시 행이면 true
 */
export const isDeletedItem = (item: any): boolean => item?.[ROW_FIELD.CUD] === ItemStatusMap.DELETE;

export const isFieldEditable = (cfg: Config, field: FieldItem): boolean => {
  if (!field) return false;

  return field.editable === true || (cfg.enabledCellEdit && field.editable !== false);
};

/**
 * grid 가용 가능한 넓이
 *
 * @param cfg Grid 설정 정보
 * @returns
 */
export const gridAvailableWidth = (cfg: Config): number => {
  const centerMargin = cfg.fixedRightIndex > 0 ? 1 : 2;

  const verticalScrollWidth = cfg.scroll.enabledVertical ? cfg.scrollbarSize + centerMargin : 0;

  return cfg.dimensions.width - verticalScrollWidth - 1;
};

/** 스크롤 방향 코드. 가로·세로가 동시에 필요하면 합산한다. */
const SCROLL_DIRECTION_CODE = {
  NONE: -1,
  UP: 1,
  DOWN: 2,
  LEFT: 10,
  RIGHT: 20,
} as const;

/**
 * 이동 대상의 위치를 기준으로 필요한 스크롤 방향 코드를 반환한다.
 *
 * 현재 표시 영역의 행/열 범위를 벗어난 경우 해당 방향의 스크롤 코드를 반환하며,
 * 고정 영역에 해당하는 컬럼은 가로 스크롤 검사에서 제외한다.
 *
 * @param cfg 그리드 설정
 * @param scrollInfo 현재 스크롤 및 표시 영역 정보
 * @param moveRowIdx 이동할 행의 인덱스
 * @param moveColIdx 이동할 컬럼의 인덱스
 * @returns 스크롤 방향 코드
 * - -1: 스크롤 불필요
 * - 1: 위쪽 스크롤
 * - 2: 아래쪽 스크롤
 * - 10: 왼쪽 스크롤
 * - 20: 오른쪽 스크롤
 */
export const getScrollDirectionCode = (cfg: Config, scrollInfo: ScrollInfo, moveRowIdx: number, moveColIdx: number) => {
  let directionCode: number = SCROLL_DIRECTION_CODE.NONE;

  if (moveRowIdx < scrollInfo.startIdx) {
    directionCode = SCROLL_DIRECTION_CODE.UP;
  } else if (moveRowIdx >= scrollInfo.startIdx + scrollInfo.insideViewRow) {
    // 온전히 보이는 행(startIdx ~ startIdx + insideViewRow - 1) 밖이면 아래로 스크롤한다.
    directionCode = SCROLL_DIRECTION_CODE.DOWN;
  }

  if (!isFixedLeftPostion(cfg, moveColIdx) && !isFixedRightPostion(cfg, moveColIdx)) {
    if (moveColIdx < scrollInfo.insideStartCol) {
      directionCode = Math.max(directionCode, 0) + SCROLL_DIRECTION_CODE.LEFT;
    } else if (moveColIdx > scrollInfo.insideEndCol) {
      directionCode = Math.max(directionCode, 0) + SCROLL_DIRECTION_CODE.RIGHT;
    }
  }

  return directionCode;
};

/**
 * 입력된 값을 리스트 형태의 문자열 배열로 변환합니다.
 *
 * - 배열인 경우: 입력된 배열을 그대로 반환합니다.
 * - 문자열인 경우: valueDelimiter를 기준으로 문자열을 분리하여 반환합니다.
 * - 그 외의 경우: 입력된 값을 배열의 단일 요소로 감싸서 반환합니다.
 *
 * @param value 변환할 값 또는 값의 배열
 * @param valueDelimiter 문자열을 분리할 때 사용할 구분자
 * @returns 리스트 형태로 변환된 값
 */
export const getListItemValue = (value: any | any[], valueDelimiter: string): string[] => {
  if (isArray(value)) {
    return value;
  } else if (isString(value)) {
    return stringSplit(value, valueDelimiter);
  } else {
    return [String(value)];
  }
};
