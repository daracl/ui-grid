import type { Config } from '@/types/GridConfig';
import type { FieldItem } from '@/types/GridField';
import type { GridMain } from '@/view/GridMain';
import { ButtonRenderer } from '@/renderer/view/ButtonRenderer';
import { HtmlRenderer } from '@/renderer/view/HtmlRenderer';
import { LinkRenderer } from '@/renderer/view/LinkRenderer';
import { TextRenderer } from '@/renderer/view/TextRenderer';
import { TreeRenderer } from '@/renderer/view/TreeRenderer';
import { ColumnWidthMeasurement } from '@/util/ColumnWidthMeasurement';
import { getMaxColumnSize } from '@/util/gridUtils';

describe('콘텐츠 기반 컬럼 너비', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    document.body.innerHTML = '';
  });

  function setup(
    Renderer:
      | typeof ButtonRenderer
      | typeof LinkRenderer
      | typeof HtmlRenderer
      | typeof TreeRenderer
      | typeof TextRenderer,
    refValue?: any,
  ) {
    const root = document.createElement('div');
    root.innerHTML = '<div class="dg-body"><div class="dg-region" data-region="center"></div></div>';
    document.body.appendChild(root);
    const item = { value: '' };
    const field = { name: 'value', renderer: { type: 'button', refValue } } as FieldItem;
    const cfg = {
      currentFields: [field],
      fixedLeftIndex: 0,
      fixedRightIndex: 0,
      scroll: { startIdx: 0 },
      dataInfo: { rowLength: 1 },
      dataManager: { getViewItems: () => [{ id: 1, depth: 3, isLeaf: true, expanded: 0 }], getRowItem: () => item },
      eventManager: { on: jest.fn() },
    } as unknown as Config;
    const opts = { header: { resize: { maxWidth: 500 } }, tree: {} };
    const main = {
      config: () => cfg,
      options: () => opts,
      i18n: () => ({}),
      element: () => ({ getElement: () => root }),
    } as unknown as GridMain;
    field.$renderer = new Renderer(field, main);
    return { root, item, field, cfg, opts: main.options() };
  }

  it.each([ButtonRenderer, LinkRenderer])(
    '빈 원본 값의 표시 label을 측정하고 이벤트를 등록하지 않는다: %p',
    (Renderer) => {
      const { root, field, cfg, opts } = setup(Renderer, () => ({ label: '상세 정보 보기' }));
      jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
        expect(this.textContent).toBe('상세 정보 보기');
        expect(this.isConnected).toBe(true);
        return { width: 123.4 } as DOMRect;
      });
      expect(getMaxColumnSize(cfg, opts, field)).toBe(124);
      expect(cfg.eventManager.on).not.toHaveBeenCalled();
      expect(root.querySelector('.dg-body-table')).toBeNull();
    },
  );

  it('HTML 노드를 이동하지 않고 복제하여 측정한다', () => {
    const original = document.createElement('strong');
    original.textContent = 'HTML';
    document.body.appendChild(original);
    const { field, cfg, opts } = setup(HtmlRenderer, () => original);
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      expect(this.querySelector('strong')).not.toBe(original);
      expect(this.textContent).toBe('HTML');
      return { width: 90 } as DOMRect;
    });
    expect(getMaxColumnSize(cfg, opts, field)).toBe(90);
    expect(original.parentElement).toBe(document.body);
  });

  it('트리의 깊이, 펼침 공간과 노드 아이콘을 함께 측정한다', () => {
    const { field, cfg, opts, item } = setup(TreeRenderer);
    item.value = '하위 항목';
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      expect((this.querySelector('.dg-cell-content') as HTMLElement).style.paddingLeft).toBe('48px');
      expect(this.querySelector('.dg-cell-content-expander.dg-invisible')).not.toBeNull();
      expect(this.querySelector('.dg-cell-content-icon.dg-file')).not.toBeNull();
      expect(this.querySelector('.dg-cell-content-title')?.textContent).toBe('하위 항목');
      return { width: 160 } as DOMRect;
    });
    expect(getMaxColumnSize(cfg, opts, field)).toBe(160);
    expect(cfg.eventManager.on).not.toHaveBeenCalled();
  });

  it('측정 실패 시 임시 DOM을 제거한다', () => {
    const { root, field, cfg, opts } = setup(ButtonRenderer, '버튼');
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => {
      throw new Error('측정 실패');
    });
    expect(() => getMaxColumnSize(cfg, opts, field)).toThrow('측정 실패');
    expect(root.querySelector('.dg-body-table')).toBeNull();
  });

  it('반복 텍스트는 호출마다 한 번 측정하고 셀 글꼴을 적용한 뒤 복원한다', () => {
    const { root, field, cfg, opts, item } = setup(TextRenderer);
    item.value = '반복';
    root.querySelector('.dg-region')!.innerHTML =
      '<table><tr><td class="dg-cell" data-cell-position="0,0"><div class="dg-cell-renderer" style="font: italic bold 18px Arial"></div></td></tr></table>';
    cfg.dataInfo.rowLength = 100;
    cfg.dataManager.getViewItems = jest.fn().mockReturnValue(Array.from({ length: 100 }, (_, id) => ({ id })));
    const measureText = jest.fn(() => {
      expect(cfg.canvasContext!.font).toContain('bold');
      expect(cfg.canvasContext!.font).toContain('18px');
      return { width: 50 };
    });
    cfg.canvasContext = { font: '12px serif', measureText } as unknown as CanvasRenderingContext2D;
    expect(getMaxColumnSize(cfg, opts, field)).toBe(66);
    expect(measureText).toHaveBeenCalledTimes(1);
    expect(cfg.canvasContext.font).toBe('12px serif');
    getMaxColumnSize(cfg, opts, field);
    expect(measureText).toHaveBeenCalledTimes(2);
  });

  it('모든 DOM을 먼저 연결하고 읽기 사이에는 DOM을 변경하지 않는다', () => {
    const { root, field, cfg, opts } = setup(ButtonRenderer, '버튼');
    cfg.dataInfo.rowLength = 3;
    cfg.dataManager.getViewItems = jest.fn().mockReturnValue([{ id: 1 }, { id: 2 }, { id: 3 }]);
    const region = root.querySelector('.dg-region')!;
    const append = jest.spyOn(region, 'appendChild');
    const read = jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => {
      expect(root.querySelectorAll('.dg-body-table')).toHaveLength(3);
      expect(append).toHaveBeenCalledTimes(1);
      return { width: 100 } as DOMRect;
    });
    expect(getMaxColumnSize(cfg, opts, field)).toBe(100);
    expect(read).toHaveBeenCalledTimes(3);
    expect(root.querySelector('.dg-body-table')).toBeNull();
  });

  it('중복 없는 텍스트는 캐시를 중단해도 정확한 너비를 반환한다', () => {
    const { field, cfg } = setup(TextRenderer);
    cfg.canvasContext = {
      measureText: jest.fn((text: string) => ({ width: text.length * 8 })),
    } as unknown as CanvasRenderingContext2D;
    const measurement = new ColumnWidthMeasurement();
    measurement.textStyleReady = true;
    for (let i = 0; i < 100; i++) {
      const value = `value-${i}`;
      expect(field.$renderer.measureContentWidth(cfg, { value }, i, measurement)).toBe(value.length * 8 + 16);
    }
    expect(measurement.textCacheEnabled).toBe(false);
    expect(measurement.textWidths.size).toBe(0);
    expect(cfg.canvasContext.measureText).toHaveBeenCalledTimes(100);
  });
});
