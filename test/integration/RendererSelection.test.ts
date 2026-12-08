import type { GridOptions } from '@/types/GridOptions';
import { getCellInfo } from '@/util/gridUtils';

describe('버튼과 링크의 선택 연동', () => {
  let DaraGrid: typeof import('@/DaraGrid').DaraGrid;
  let grid: InstanceType<typeof DaraGrid>;
  let element: HTMLElement;

  beforeAll(() => {
    Object.defineProperty(globalThis, 'APP_VERSION', { configurable: true, value: 'test' });
    HTMLCanvasElement.prototype.getContext = jest.fn().mockReturnValue({
      font: '',
      measureText: (text: string) => ({ width: text.length * 8 }),
    }) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    DaraGrid = require('@/DaraGrid').DaraGrid;
  });

  afterEach(() => {
    grid?.destroy();
    document.body.innerHTML = '';
  });

  function create(type: string, mode: string, click?: () => void, extra = {}) {
    element = document.createElement('div');
    document.body.appendChild(element);
    grid = DaraGrid.create(element, {
      width: 500,
      height: 300,
      selectionMode: mode,
      rowIdField: 'id',
      fields: [
        { name: 'id', width: 80 },
        {
          name: 'action',
          width: 140,
          renderer: { type, click, refValue: { go: { label: '이동', href: 'https://example.com' } } },
        },
      ],
      items: [0, 1, 2].map((id) => ({ id, action: 'go' })),
      ...extra,
    } as unknown as GridOptions);
    return (grid as unknown as { gridMain: any }).gridMain;
  }

  function press(row: number, init: MouseEventInit = {}) {
    const main = (grid as unknown as { gridMain: any }).gridMain;
    const col = main.config().currentFields.findIndex((field: { name: string }) => field.name === 'action');
    const cell = element.querySelector(`.dg-body [data-cell-position="${row},${col}"]`)!;
    const content = cell.querySelector('.dg-cell-content')!;
    const event = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, ...init });
    content.dispatchEvent(event);
    return { cell, content, event };
  }

  it.each(['button', 'link'])('%s는 콜백 전에 셀을 선택하고 콜백은 한 번 실행한다', (type) => {
    const click = jest.fn(() => {
      expect(main.config().selection.startCell.startIdx).toBe(1);
      expect(main.config().currentFields[main.config().selection.startCell.startCol].name).toBe('action');
    });
    const cellClick = jest.fn();
    const main = create(type, 'cell', click, { body: { cellClick } });
    const { cell } = press(1);
    expect(click).toHaveBeenCalledTimes(1);
    expect(cell.classList.contains('dg-selection')).toBe(true);
    expect(cellClick).not.toHaveBeenCalled();
    expect(main.config().selection.isMouseDown).toBe(false);
  });

  it('URL 링크는 선택 후 기본 이동 속성과 기본 동작을 유지한다', () => {
    const main = create('link', 'row');
    const { content, event } = press(1, { ctrlKey: true });
    expect(event.defaultPrevented).toBe(false);
    expect(content.getAttribute('href')).toBe('https://example.com');
    expect(content.getAttribute('target')).toBe('_blank');
    expect(main.selectionInfo.getRowIds()).toEqual([1]);
  });

  it('none에서는 선택하지 않고 버튼을 실행한다', () => {
    const click = jest.fn();
    create('button', 'none', click);
    press(1);
    expect(click).toHaveBeenCalledTimes(1);
    expect(element.querySelector('.dg-body .dg-selection')).toBeNull();
  });

  it('다중 행 선택의 Ctrl·Shift 및 체크 연동을 유지한다', () => {
    const main = create('button', 'multiRow', jest.fn(), {
      aside: { rowCheckbox: { enabled: true, checkOnRowSelect: true } },
    });
    press(0);
    press(2, { ctrlKey: true });
    expect(main.selectionInfo.getRowIds().sort()).toEqual([0, 2]);
    press(0);
    press(2, { shiftKey: true });
    expect(main.selectionInfo.getRowIds().sort()).toEqual([0, 1, 2]);
    expect(grid.getCheckedItems().length).toBe(3);
  });

  it('우클릭과 비활성 버튼은 선택과 콜백을 실행하지 않는다', () => {
    const click = jest.fn();
    create('button', 'cell', click);
    press(1, { button: 2 });
    const { content } = press(0);
    click.mockClear();
    content.classList.add('dg-disabled');
    content.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, button: 0 }));
    expect(click).not.toHaveBeenCalled();
  });

  it.each(['button', 'link'])('%s를 반복 렌더링해도 클릭당 선택과 콜백은 한 번만 처리한다', (type) => {
    const click = jest.fn();
    const main = create(type, 'cell', click);
    const selection = jest.spyOn(main.selectionInfo, 'setSelectionRangeInfo');
    for (let i = 0; i < 100; i++) {
      const { cell } = press(i % 3);
      const info = getCellInfo(main.config(), cell as HTMLElement);
      info.field.$renderer.render(info, cell.querySelector<HTMLElement>('.dg-cell-renderer')!);
    }
    expect(click).toHaveBeenCalledTimes(100);
    expect(selection).toHaveBeenCalledTimes(100);
  });
});
