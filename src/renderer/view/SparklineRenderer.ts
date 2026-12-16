import type { CellInfo, Config } from '@t/GridConfig';
import type { FieldItem } from '@t/GridField';
import type { GridOptions } from '@/types/GridOptions';
import type { RefChartValue } from '@/types/RefValue';
import type { GridMain } from '@/view/GridMain';
import { CELL_PADDING } from '@/constants';
import { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import { getElementRect } from '@/util/domUtils';

interface TooltipState {
  data: number[];
  width: number;
}

/**
 * Sparkline renderer
 */
export class SparklineRenderer extends ViewCellRenderer {
  private rendererTooltip: HTMLDivElement | null = null;

  /** document.body에 만든 툴팁 요소를 제거한다. */
  public destroy(): void {
    this.rendererTooltip?.remove();
    this.rendererTooltip = null;
  }

  /**
   * Canvas별 tooltip 상태
   *
   * Grid에서 cell/canvas가 재사용될 수 있기 때문에
   * 이벤트 핸들러에서 data를 직접 closure로 잡지 않고
   * 최신 data를 여기서 교체한다.
   */
  private readonly rendererTooltipStates = new WeakMap<HTMLCanvasElement, TooltipState>();

  constructor(field: FieldItem, gridMain: GridMain) {
    super(field, gridMain);
  }

  public render(cellInfo: CellInfo, element: HTMLElement): void {
    const item = cellInfo.item;

    const value = this.getValue(item);
    const refValue = this.getRefValue(value, item) as RefChartValue;
    // refValue 설정이 없거나 값이 없어서 refValue가 비어 있어도 오류 없이 그리지 않는다.
    const data = refValue?.value;

    // -------------------------
    // 데이터 없음: 그리지 않고 이전에 그린 내용을 지운다(셀이 다른 행에 재사용될 수 있다).
    // -------------------------

    if (!Array.isArray(data) || data.length === 0) {
      element.replaceChildren();

      this.hideTooltip();

      return;
    }

    // -------------------------
    // Cell size
    // -------------------------

    const cellElement = this.getClosestCellElement(element);

    const rect = getElementRect(cellElement);

    const width = Math.max(0, Math.floor(rect.width - CELL_PADDING.horizontal));

    const height = Math.max(0, Math.floor(rect.height - CELL_PADDING.vertical));

    if (width <= 0 || height <= 0) {
      return;
    }

    // -------------------------
    // Canvas
    // -------------------------

    let canvas = element.firstElementChild as HTMLCanvasElement | null;

    if (!canvas || canvas.tagName !== 'CANVAS') {
      canvas = document.createElement('canvas');

      element.replaceChildren(canvas);
    }

    const resized = canvas.width !== width || canvas.height !== height;

    if (resized) {
      canvas.width = width;
      canvas.height = height;
    }

    // -------------------------
    // Tooltip
    // -------------------------

    this.bindTooltip(canvas, data as number[], width);

    // -------------------------
    // Render cache
    // -------------------------

    const state = canvas.dataset;
    const dataId = this.getDataId(data);

    /**
     * Canvas 크기와 data가 모두 동일하면
     * Canvas drawing은 다시 하지 않는다.
     */
    if (!resized && state.dataId === dataId && state.dataLength === String(data.length)) {
      return;
    }

    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return;
    }

    // -------------------------
    // Min / Max
    // -------------------------

    let min = data[0];
    let max = data[0];

    for (let i = 1; i < data.length; i++) {
      const value = data[i];

      if (value < min) {
        min = value;
      }

      if (value > max) {
        max = value;
      }
    }

    const range = max - min || 1;

    // -------------------------
    // Graph size
    // -------------------------

    const xPadding = 5;
    const yPadding = 5;

    const graphWidth = Math.max(0, width - xPadding * 2);

    const graphHeight = Math.max(0, height - yPadding * 2);

    const lastIndex = data.length - 1;

    const step = lastIndex > 0 ? graphWidth / lastIndex : 0;

    // -------------------------
    // Clear
    // -------------------------

    ctx.clearRect(0, 0, width, height);

    // -------------------------
    // Line
    // -------------------------

    ctx.strokeStyle = '#007acc';
    ctx.lineWidth = 1;

    ctx.beginPath();

    for (let i = 0; i < data.length; i++) {
      const val = data[i];

      const x = xPadding + i * step;

      const y = yPadding + (1 - (val - min) / range) * graphHeight;

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.stroke();

    // -------------------------
    // Points
    // -------------------------

    for (let i = 0; i < data.length; i++) {
      const val = data[i];

      const x = xPadding + i * step;

      const y = yPadding + (1 - (val - min) / range) * graphHeight;

      if (val === max) {
        // 최대값
        ctx.fillStyle = '#28a745';
      } else if (val === min) {
        // 최소값
        ctx.fillStyle = '#dc3545';
      } else if (i === 0 || i === lastIndex) {
        // 첫 번째 / 마지막
        ctx.fillStyle = '#0000ff';
      } else {
        // 일반 point
        ctx.fillStyle = '#ff9900';
      }

      ctx.beginPath();

      ctx.arc(x, y, 2.5, 0, Math.PI * 2);

      ctx.fill();
    }

    // -------------------------
    // Save render state
    // -------------------------

    state.dataId = dataId;
    state.dataLength = String(data.length);
  }

  /**
   * Canvas에 tooltip 이벤트를 한 번만 등록한다.
   *
   * Canvas가 Grid에 의해 재사용되는 경우에도
   * 최신 data를 사용하도록 TooltipState를 갱신한다.
   */
  private bindTooltip(canvas: HTMLCanvasElement, data: number[], width: number): void {
    let state = this.rendererTooltipStates.get(canvas);

    // 최초 등록
    if (!state) {
      state = {
        data,
        width,
      };

      this.rendererTooltipStates.set(canvas, state);

      canvas.addEventListener('mousemove', (event: MouseEvent) => {
        this.handleTooltipMouseMove(canvas, event);
      });

      canvas.addEventListener('mouseleave', () => {
        this.hideTooltip();
      });

      return;
    }

    // Canvas가 다른 row에 재사용된 경우
    state.data = data;
    state.width = width;
  }

  /**
   * Tooltip mouse move 처리
   */
  private handleTooltipMouseMove(canvas: HTMLCanvasElement, event: MouseEvent): void {
    const state = this.rendererTooltipStates.get(canvas);

    if (!state || state.data.length === 0) {
      this.hideTooltip();
      return;
    }

    const rect = canvas.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;

    const xPadding = 5;

    const graphWidth = state.width - xPadding * 2;

    if (graphWidth <= 0) {
      this.hideTooltip();
      return;
    }

    // Graph 영역 밖
    if (mouseX < xPadding || mouseX > state.width - xPadding) {
      this.hideTooltip();
      return;
    }

    const ratio = (mouseX - xPadding) / graphWidth;

    const lastIndex = state.data.length - 1;

    const index = Math.max(0, Math.min(lastIndex, Math.round(ratio * lastIndex)));

    const value = state.data[index];

    this.showTooltip(event.clientX, event.clientY, String(value));
  }

  /**
   * Tooltip 표시
   *
   * Renderer당 tooltip DOM 하나만 생성하여 재사용한다.
   */
  private showTooltip(x: number, y: number, value: string): void {
    if (!this.rendererTooltip) {
      this.rendererTooltip = document.createElement('div');

      this.rendererTooltip.style.cssText = `
        position: fixed;
        z-index: 99999;
        padding: 4px 7px;
        background: #333;
        color: #fff;
        border-radius: 3px;
        font-size: 12px;
        line-height: 1.2;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
      `;

      document.body.appendChild(this.rendererTooltip);
    }

    this.rendererTooltip.textContent = value;

    this.rendererTooltip.style.left = `${x + 10}px`;

    this.rendererTooltip.style.top = `${y + 10}px`;

    this.rendererTooltip.style.display = 'block';
  }

  /**
   * Tooltip 숨김
   */
  private hideTooltip(): void {
    if (this.rendererTooltip) {
      this.rendererTooltip.style.display = 'none';
    }
  }

  /**
   * Array reference 기반 ID
   *
   * 같은 배열 reference를 사용하는 동안
   * Canvas redraw를 방지한다.
   *
   * 주의:
   * 배열 자체를 mutate하는 경우에는
   * 변경을 감지하지 못한다.
   */
  private readonly dataIds = new WeakMap<object, string>();

  private dataIdSequence = 0;

  private getDataId(data: unknown[]): string {
    let id = this.dataIds.get(data);

    if (!id) {
      id = String(++this.dataIdSequence);

      this.dataIds.set(data, id);
    }

    return id;
  }

  public getMinWidth(_cfg: Config, _opts: GridOptions) {
    return 60;
  }
}
