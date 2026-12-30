import type { GridOptions } from '@/types/GridOptions';

/** dropdown 편집 목록의 키보드 이동·선택 테스트 */
describe('dropdown 편집 목록 키보드 선택', () => {
  let DaraGrid: typeof import('@/DaraGrid').DaraGrid;
  let grids: InstanceType<typeof DaraGrid>[] = [];

  beforeAll(() => {
    Object.defineProperty(globalThis, 'APP_VERSION', { configurable: true, value: 'test' });
    Object.defineProperty(globalThis, 'PointerEvent', { configurable: true, value: class extends MouseEvent {} });
    HTMLCanvasElement.prototype.getContext = jest.fn().mockReturnValue({
      font: '',
      measureText: (text: string) => ({ width: text.length * 8 }),
    }) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    DaraGrid = require('@/DaraGrid').DaraGrid;
  });

  afterEach(() => {
    grids.forEach((grid) => grid.destroy());
    grids = [];
    document.body.innerHTML = '';
  });

  const create = (listItem: Record<string, unknown> = {}) => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    const grid = DaraGrid.create(element, {
      width: 640,
      height: 320,
      rowIdField: 'id',
      editable: true,
      selectionMode: 'multiCell',
      fields: [
        { name: 'id', width: 80, editable: false },
        {
          name: 'status',
          width: 120,
          renderer: { type: 'dropdown' },
          editRenderer: {
            type: 'dropdown',
            listItem: {
              list: [
                { value: 'A', label: 'Active' },
                { value: 'B', label: 'Blocked', disabled: true },
                { value: 'C', label: 'Closed' },
                { value: 'D', label: 'Done' },
              ],
              ...listItem,
            },
          },
        },
        { name: 'name', width: 120, editRenderer: { type: 'text' } },
      ],
      items: [1, 2, 3].map((id) => ({ id, status: 'A', name: `n${id}` })),
    } as unknown as GridOptions);
    grids.push(grid);

    const main = (grid as unknown as { gridMain: any }).gridMain;
    const cfg = main.config();
    const col = (name: string) => cfg.currentFields.findIndex((item: { name: string }) => item.name === name);
    const cell = (row: number, name: string) =>
      element.querySelector(`.dg-body [data-cell-position="${row},${col(name)}"]`) as HTMLElement;
    const click = (row: number, name: string) => {
      cell(row, name).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    };
    const press = (code: string, init: KeyboardEventInit = {}) =>
      (element.querySelector('.dg-text-editor') as HTMLElement).dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, cancelable: true, code, ...init }),
      );
    const menu = () => main.getRendererLayerElement().querySelector('.dg-dropdown-menu') as HTMLElement;
    const isOpen = () => !!menu() && menu().style.display !== 'none';
    const activeLabel = () => menu().querySelector('.dg-dropdown-item.dg-active')?.textContent ?? null;
    const status = (id: number) => cfg.dataManager.getRowItem(id).status;

    return { grid, cfg, col, click, press, menu, isOpen, activeLabel, status };
  };

  it('방향키는 disabled 항목을 건너뛰어 이동하고 Enter 로 선택한다', () => {
    const t = create();
    t.click(0, 'status');
    t.press('Space');

    expect(t.isOpen()).toBe(true);
    // 열릴 때 현재 값 항목이 활성 위치다.
    expect(t.activeLabel()).toBe('Active');

    t.press('ArrowDown');
    expect(t.isOpen()).toBe(true);
    expect(t.activeLabel()).toBe('Closed');
    // 목록이 열려 있는 동안 셀 선택은 움직이지 않는다.
    expect(t.cfg.selection.startCell.startIdx).toBe(0);

    t.press('ArrowDown');
    t.press('ArrowDown');
    expect(t.activeLabel()).toBe('Done');

    t.press('Home');
    expect(t.activeLabel()).toBe('Active');
    t.press('End');
    expect(t.activeLabel()).toBe('Done');
    t.press('ArrowUp');
    expect(t.activeLabel()).toBe('Closed');

    t.press('Enter');
    expect(t.status(1)).toBe('C');
    expect(t.isOpen()).toBe(false);
    expect(t.cfg.selection.startCell.startIdx).toBe(0);
  });

  it('목록이 닫혀 있으면 방향키는 기존처럼 셀을 이동한다', () => {
    const t = create();
    t.click(0, 'status');
    t.press('ArrowDown');

    expect(t.isOpen()).toBe(false);
    expect(t.cfg.selection.startCell.startIdx).toBe(1);
    expect(t.status(1)).toBe('A');
  });

  it('처리하지 않는 키는 목록을 닫고 기존 동작을 한다', () => {
    const t = create();
    t.click(0, 'status');
    t.press('Space');
    t.press('ArrowDown');
    t.press('ArrowRight');

    expect(t.isOpen()).toBe(false);
    expect(t.cfg.selection.startCell.startCol).toBe(t.col('name'));
    expect(t.status(1)).toBe('A');
  });

  it('multiple 은 Space 로 토글하고 목록을 열어 둔다', () => {
    const t = create({ multiple: true, includeAllOption: false });
    t.click(0, 'status');
    t.press('Space');
    t.press('ArrowDown');
    t.press('Space');

    expect(t.status(1)).toBe('A,C');
    expect(t.isOpen()).toBe(true);
    expect(t.activeLabel()).toBe('Closed');

    t.press('Space');
    expect(t.status(1)).toBe('A');
    expect(t.isOpen()).toBe(true);
  });
});
