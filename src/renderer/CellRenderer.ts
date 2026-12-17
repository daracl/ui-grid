import type { FieldItem } from '@t/GridField';
import type { CellInfo, Config } from '@/types/GridConfig';
import type { GridOptions } from '@/types/GridOptions';
import type { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import type { GridMain } from '@/view/GridMain';
import { TEXT_ALIGN_STYLE } from '@/constantStyles';
import { isEmpty } from '@/util/utils';

export abstract class CellRenderer {
  protected field;
  protected fieldName;
  protected gridMain;
  protected language;
  protected readonly enabledTooltip: boolean;

  constructor(field: FieldItem, gridMain: GridMain) {
    this.field = field;
    this.fieldName = field.name;
    this.gridMain = gridMain;
    this.language = this.gridMain.i18n();
    this.enabledTooltip = gridMain.options().enabledTooltip;
  }

  /**
   * 편집 기능을 지원하는지 여부
   *
   * @returns {boolean}
   */
  public abstract supportsEdit(): boolean;

  /**
   * view render
   *
   * @param {HTMLElement} element td element
   @param {CellInfo} cellInfo cell info
   */
  public abstract render(cellInfo: CellInfo, element: HTMLElement): void;

  public abstract tooltip(element: HTMLElement, value: any): void;

  public abstract getValue(rowItem: any, initValue?: any): any;

  public getClosestCellElement(target: HTMLElement) {
    return target.closest('.dg-cell') as HTMLElement;
  }

  public supportsInteraction() {
    return false;
  }

  /**
   * 보기 전용 renderer 인지 여부.
   * true 이면 그리드가 편집 가능해도 이 필드는 편집하지 않는다.
   *
   * @returns {boolean}
   */
  public isReadOnly() {
    return false;
  }

  /**
   * 그리드를 파괴할 때 호출된다. 그리드 바깥(document 등)에 만든 요소가 있으면 여기서 제거한다.
   */
  public destroy(): void {
    // 기본 렌더러는 정리할 자원이 없다.
  }

  public bindEvents(_eventType: string, _cellInfo: CellInfo, _element: HTMLElement): boolean {
    return false;
  }

  /**
   *  값 정렬 스타일
   * @returns {string} align style
   */
  public alignStyle(): string {
    return TEXT_ALIGN_STYLE.left;
  }

  /**
   *
   * @param cfg 설정
   * @param opts 옵션
   * @returns
   */
  public getMinWidth(cfg: Config, opts: GridOptions) {
    return opts.header.resize.minWidth;
  }

  /** 자동 너비 계산에 필요한 셀 전체 너비를 반환한다. */
  public measureContentWidth(cfg: Config, item: any, rowIndex: number, measurement?: ColumnWidthMeasurement): number {
    const value = this.getValue(item);
    if (isEmpty(value)) return 16;
    const context = cfg.canvasContext;
    if (!context) return 16;
    const text = String(value);
    if (!measurement) return context.measureText(text).width + 16;
    if (!measurement.textStyleReady) {
      const col = cfg.currentFields.indexOf(this.field);
      const element = this.gridMain
        .element()
        .getElement()
        .querySelector(`.dg-body .dg-cell[data-cell-position$=",${col}"] > .dg-cell-renderer`);
      if (element) {
        const style = getComputedStyle(element);
        const font = [
          style.fontStyle === 'normal' ? '' : style.fontStyle,
          style.fontVariant === 'normal' ? '' : style.fontVariant,
          style.fontWeight === 'normal' || style.fontWeight === '400' ? '' : style.fontWeight,
          style.fontSize,
          style.fontFamily,
        ]
          .filter(Boolean)
          .join(' ');
        if (context.font !== font) context.font = font;
      }
      measurement.textStyleReady = true;
    }
    if (!measurement.textCacheEnabled) return context.measureText(text).width + 16;
    let width = measurement.textWidths.get(text);
    if (width === undefined) {
      width = context.measureText(text).width + 16;
      measurement.textWidths.set(text, width);
      // 중복이 없는 컬럼은 캐시 조회·저장 비용을 더 이상 지불하지 않는다.
      if (measurement.textWidths.size === 16 && measurement.textCacheHits === 0) {
        measurement.textCacheEnabled = false;
        measurement.textWidths.clear();
      }
    } else {
      measurement.textCacheHits++;
    }
    return width;
  }

  public applyRendererRefState(contentElement: HTMLElement, refValue: any) {
    const isHide = refValue?.hide ?? false;

    const classList = contentElement.classList;
    if (classList.contains('dg-hide') !== isHide) {
      classList.toggle('dg-hide', isHide);
    }

    if (isHide) return false;

    const isDisabled = refValue?.disabled ?? false;

    if (classList.contains('dg-disabled') !== isDisabled) {
      classList.toggle('dg-disabled', isDisabled);
    }
  }
}
