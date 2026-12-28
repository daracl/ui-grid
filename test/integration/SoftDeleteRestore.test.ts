import type { GridOptions } from '@/types/GridOptions';
import { ItemStatusMap, ROW_FIELD } from '@/constants';

/** soft 삭제 표시를 행별로 풀고 상태를 읽는 API 테스트 */
describe('soft 삭제 표시 해제와 상태 조회', () => {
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
    jest.useRealTimers();
    grids.forEach((grid) => grid.destroy());
    grids = [];
    document.body.innerHTML = '';
  });

  const create = (options: Record<string, unknown> = {}) => {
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
        { name: 'name', width: 120, editRenderer: { type: 'text' } },
        { name: 'qty', width: 100, editRenderer: { type: 'number' } },
      ],
      items: [1, 2, 3, 4].map((id) => ({ id, name: `n${id}`, qty: String(id) })),
      ...options,
    } as unknown as GridOptions);
    grids.push(grid);

    const main = (grid as unknown as { gridMain: any }).gridMain;
    const cfg = main.config();
    const dm = cfg.dataManager;
    const field = (name: string) => cfg.currentFields.find((item: { name: string }) => item.name === name);
    const col = (name: string) => cfg.currentFields.findIndex((item: { name: string }) => item.name === name);
    const cell = (row: number, name: string) =>
      element.querySelector(`.dg-body [data-cell-position="${row},${col(name)}"]`) as HTMLElement;
    const rowEl = (row: number, region = 'center') =>
      element.querySelector(`.dg-region[data-region="${region}"] .dg-row[data-row="${row}"]`) as HTMLElement;
    const isDeleteRow = (row: number, region = 'center') => rowEl(row, region).classList.contains('dg-status-delete');
    const edit = (id: number | string, name: string, value: unknown) => dm.setChangeValue(dm.getRowItem(id), field(name), value);
    const click = (row: number, name: string) => {
      cell(row, name).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    };
    const press = (code: string, init: KeyboardEventInit = {}) =>
      (element.querySelector('.dg-text-editor') as HTMLElement).dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, cancelable: true, code, ...init }),
      );
    const paste = (text: string) => {
      const event = new Event('paste', { bubbles: true, cancelable: true }) as Event & { clipboardData: unknown };
      event.clipboardData = { getData: () => text };
      (element.querySelector('.dg-paste-area') as HTMLElement).dispatchEvent(event);
    };
    const changedIds = () => grid.getChangedItems().map((item) => item.id);

    return { grid, main, cfg, dm, element, cell, isDeleteRow, edit, click, press, paste, changedIds };
  };

  it('T1 조회 행을 삭제 표시한 뒤 풀면 R 로 돌아가고 변경 목록에서 빠진다', () => {
    const t = create();
    t.grid.removeItems([2]);
    expect(t.grid.getItemStatus(2)).toBe('D');
    expect(t.isDeleteRow(1)).toBe(true);

    expect(t.grid.restoreItems([2])).toEqual([2]);
    expect(t.grid.getItemStatus(2)).toBe('R');
    expect(t.isDeleteRow(1)).toBe(false);
    expect(t.grid.getChangedItems()).toEqual([]);
    expect(t.grid.getItemById(2)[ROW_FIELD.PREV_STATUS]).toBeUndefined();
  });

  it('T2 수정한 행은 U 로 돌아가고 수정한 값을 유지한다', () => {
    const t = create();
    t.edit(2, 'name', 'changed');
    t.grid.removeItems([2]);
    t.grid.restoreItems([2]);
    expect(t.grid.getItemStatus(2)).toBe('U');
    expect(t.grid.getItemById(2).name).toBe('changed');
    expect(t.changedIds()).toEqual([2]);
  });

  it('T3 추가 행은 기본 옵션에서 삭제 표시로 남고 풀면 C 로 돌아간다', () => {
    const t = create();
    t.grid.createItem({ id: 'new', name: 'new' });
    t.grid.removeItems(['new']);
    expect(t.grid.getItemStatus('new')).toBe('D');
    expect(t.grid.getAllItems().map((item) => item.id)).toContain('new');
    t.grid.restoreItems(['new']);
    expect(t.grid.getItemStatus('new')).toBe('C');
  });

  it('T4 softDeleteNewRows: false 이면 추가 행은 표에서 빠지고 저장된 행은 삭제 표시한다', () => {
    const t = create({ softDeleteNewRows: false });
    t.grid.createItem({ id: 'new', name: 'new' });
    const undoCount = t.dm.getUndoHistoryCount();

    t.grid.removeItems(['new', 2]);
    expect(t.grid.getAllItems().map((item) => item.id)).toEqual([1, 2, 3, 4]);
    expect(t.grid.getItemStatus('new')).toBeUndefined();
    expect(t.grid.getItemStatus(2)).toBe('D');
    expect(t.grid.getChanges()).toEqual({ created: [], updated: [], deleted: [{ id: 2, name: 'n2', qty: '2' }] });

    // 한 번의 삭제는 하나의 Undo 단위이며, 되돌리면 추가 행이 C 상태로 돌아온다.
    expect(t.dm.getUndoHistoryCount()).toBe(undoCount + 1);
    t.dm.undo();
    expect(t.grid.getItemStatus('new')).toBe('C');
    expect(t.grid.getItemStatus(2)).toBe('R');
    expect(t.grid.getChanges().created.map((item) => item.id)).toEqual(['new']);
  });

  it('T4 softDeleteNewRows: false 에서 없는 ID 가 섞이면 아무것도 바꾸지 않는다', () => {
    const t = create({ softDeleteNewRows: false });
    t.grid.createItem({ id: 'new', name: 'new' });
    expect(() => t.grid.removeItems(['new', 2, 'missing'])).toThrow('Row not found');
    expect(t.grid.getItemStatus('new')).toBe('C');
    expect(t.grid.getItemStatus(2)).toBe('R');
  });

  it('T5 삭제 → 복원을 Undo/Redo 로 차례로 되돌린다', () => {
    const t = create();
    t.edit(2, 'name', 'changed');
    t.grid.removeItems([2]);
    t.grid.restoreItems([2]);
    const undoCount = t.dm.getUndoHistoryCount();

    t.dm.undo(); // 복원 취소 → 다시 삭제 표시
    expect(t.grid.getItemStatus(2)).toBe('D');
    expect(t.isDeleteRow(1)).toBe(true);
    expect(t.dm.getUndoHistoryCount()).toBe(undoCount - 1);

    t.dm.redo(); // 복원
    expect(t.grid.getItemStatus(2)).toBe('U');
    expect(t.isDeleteRow(1)).toBe(false);

    t.dm.undo();
    t.dm.undo(); // 삭제 취소
    expect(t.grid.getItemStatus(2)).toBe('U');
    t.dm.redo(); // 다시 삭제 표시. 이력으로 되살린 삭제 표시도 직전 상태를 보관한다.
    expect(t.grid.getItemStatus(2)).toBe('D');
    t.dm.clearHistory();
    t.grid.restoreItems([2]);
    expect(t.grid.getItemStatus(2)).toBe('U');
  });

  it('T6 Undo 이력을 비운 뒤에도 직전 상태로 풀린다', () => {
    const t = create();
    t.edit(3, 'name', 'changed');
    t.grid.removeItems([2, 3]);
    t.dm.clearHistory();
    expect(t.dm.canUndo()).toBe(false);

    expect(t.grid.restoreItems([2, 3])).toEqual([2, 3]);
    expect(t.grid.getItemStatus(2)).toBe('R');
    expect(t.grid.getItemStatus(3)).toBe('U');
    expect(t.dm.getUndoHistoryCount()).toBe(1);
  });

  it('삭제 표시가 아닌 행은 건너뛰고 없는 ID 는 변경 전에 거부한다', () => {
    const t = create();
    t.grid.removeItems([2]);
    expect(t.grid.restoreItems([1])).toEqual([]);
    expect(t.grid.restoreItems([])).toEqual([]);
    const undoCount = t.dm.getUndoHistoryCount();

    expect(() => t.grid.restoreItems([2, 'missing'])).toThrow('Row not found');
    expect(t.grid.getItemStatus(2)).toBe('D');
    expect(t.dm.getUndoHistoryCount()).toBe(undoCount);
    expect(t.grid.restoreItems([1, 2, 2])).toEqual([2]);
  });

  it('T7 enabledOnDeleted 버튼 칸은 삭제 표시 행에서도 눌리고 일반 칸은 편집에 들어가지 않는다', () => {
    jest.useFakeTimers();
    const click = jest.fn();
    const t = create({
      fields: [
        { name: 'id', width: 80, editable: false },
        { name: 'name', width: 120, editRenderer: { type: 'text' } },
        { name: 'act', width: 80, editable: false, enabledOnDeleted: true, renderer: { type: 'button', click } },
      ],
      items: [1, 2].map((id) => ({ id, name: `n${id}`, act: 'del' })),
    });
    t.grid.removeItems([1]);

    // 누를 수 있게 표시하는 클래스는 지정한 칸에만 붙는다.
    expect(t.cell(0, 'act').classList.contains('dg-delete-enabled')).toBe(true);
    expect(t.cell(0, 'name').classList.contains('dg-delete-enabled')).toBe(false);

    t.cell(0, 'act')
      .querySelector('.dg-cell-content')!
      .dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 }));
    expect(click).toHaveBeenCalledTimes(1);

    // 더블 클릭
    t.click(0, 'name');
    t.click(0, 'name');
    jest.advanceTimersByTime(50);
    expect(document.querySelector('.dg-edit-input')).toBeNull();

    // 키 입력
    t.press('KeyA', { key: 'a' });
    expect(document.querySelector('.dg-edit-input')).toBeNull();

    // 붙여 넣기 : 삭제 표시 행은 건너뛰고 다음 행에는 붙는다.
    t.paste('x\ny');
    expect(t.grid.getItemById(1).name).toBe('n1');
    expect(t.grid.getItemById(2).name).toBe('y');
    expect(t.grid.getItemStatus(1)).toBe('D');

    // 삭제 표시가 아닌 행은 그대로 편집에 들어간다.
    t.click(1, 'name');
    t.click(1, 'name');
    jest.advanceTimersByTime(50);
    expect(document.querySelector('.dg-edit-input')).not.toBeNull();
  });

  it('T8 getItemStatus / getChanges 는 추가·수정·삭제를 나누고 getChangedItems 결과는 그대로다', () => {
    const t = create();
    t.grid.createItem({ id: 'new', name: 'new' });
    t.grid.createItem({ id: 'gone', name: 'gone' });
    t.edit(1, 'name', 'changed');
    t.grid.removeItems([3, 'gone']);

    expect([1, 2, 3, 'new', 'gone', 'missing'].map((id) => t.grid.getItemStatus(id))).toEqual([
      'U',
      'R',
      'D',
      'C',
      'D',
      undefined,
    ]);

    const changes = t.grid.getChanges();
    expect(changes.created).toEqual([{ id: 'new', name: 'new' }]);
    expect(changes.updated).toEqual([{ id: 1, name: 'changed', qty: '1' }]);
    // 저장한 적 없는 추가 행을 삭제 표시한 경우는 보낼 것이 없어 빠진다.
    expect(changes.deleted).toEqual([{ id: 3, name: 'n3', qty: '3' }]);

    // 기존 반환 형식 : 변경된 행 전체, 상태값(_$CUD) 포함
    expect(t.grid.getChangedItems().map((item: Record<string, unknown>) => [item.id, item[ROW_FIELD.CUD]])).toEqual([
      [1, 'U'],
      [3, 'D'],
      ['new', 'C'],
      ['gone', 'D'],
    ]);
    expect(Object.keys(t.grid.getChangedItems()[1]).some((key) => key.startsWith('_dg'))).toBe(false);
  });

  it('T9 삭제 표시 행에 updateItems 를 해도 값만 바뀌고 삭제 표시는 유지된다', () => {
    const t = create();
    t.grid.removeItems([2]);
    expect(t.grid.updateItems([{ id: 2, name: 'server' }])).toBe(1);
    expect(t.grid.getItemById(2).name).toBe('server');
    expect(t.grid.getItemStatus(2)).toBe('D');
    expect(t.isDeleteRow(1)).toBe(true);
    t.grid.restoreItems([2]);
    expect(t.grid.getItemStatus(2)).toBe('R');
  });

  it('setItems 로 다시 채우면 삭제 표시와 보관한 직전 상태가 비워진다', () => {
    const t = create();
    const items = t.grid.getItemsByIds([1, 2, 3, 4]);
    t.edit(2, 'name', 'changed');
    t.grid.removeItems([2, 3]);
    expect(items[1][ROW_FIELD.PREV_STATUS]).toBe(ItemStatusMap.MODIFY);

    t.grid.setItems(items); // 같은 행 객체를 다시 넣어도 비워진다.
    expect([1, 2, 3, 4].map((id) => t.grid.getItemStatus(id))).toEqual(['R', 'R', 'R', 'R']);
    expect(items[1][ROW_FIELD.PREV_STATUS]).toBeUndefined();
    expect(t.isDeleteRow(1)).toBe(false);
    expect(t.grid.restoreItems([2, 3])).toEqual([]);
    expect(t.grid.getChanges()).toEqual({ created: [], updated: [], deleted: [] });
  });

  it('T10 고정 열이 있어도 세 영역의 행에 삭제 표시가 붙고 풀린다', () => {
    const t = create({
      fixedLeftIndex: 1,
      fixedRightIndex: 3,
      fields: [
        { name: 'id', width: 80, editable: false },
        { name: 'name', width: 120, editRenderer: { type: 'text' } },
        { name: 'qty', width: 100, editRenderer: { type: 'number' } },
        { name: 'memo', width: 100 },
      ],
    });
    t.grid.removeItems([1]);
    expect(['left', 'center', 'right'].map((region) => t.isDeleteRow(0, region))).toEqual([true, true, true]);
    t.click(0, 'name');
    expect(['left', 'center', 'right'].map((region) => t.isDeleteRow(0, region))).toEqual([true, true, true]);
    t.grid.restoreItems([1]);
    expect(['left', 'center', 'right'].map((region) => t.isDeleteRow(0, region))).toEqual([false, false, false]);
  });

  describe('트리', () => {
    const treeOptions = (extra: Record<string, unknown> = {}) => ({
      tree: { idField: 'id', childrenField: 'children', expandDepth: 9 },
      fields: [
        { name: 'name', width: 160, renderer: { type: 'tree' } },
        { name: 'qty', width: 100 },
      ],
      items: [
        { id: 'p', name: 'p', children: [{ id: 'child', name: 'child', children: [{ id: 'leaf', name: 'leaf' }] }] },
        { id: 'q', name: 'q' },
      ],
      ...extra,
    });
    const statuses = (grid: InstanceType<typeof DaraGrid>) =>
      ['p', 'child', 'leaf', 'q'].map((id) => grid.getItemStatus(id)).join('');

    it('T11 부모를 풀면 자손까지 함께 풀리고 한 번의 Undo 로 되돌린다', () => {
      const t = create(treeOptions());
      t.grid.removeItems(['p']);
      expect(statuses(t.grid)).toBe('DDDR');

      expect(t.grid.restoreItems(['p'])).toEqual(['p', 'child', 'leaf']);
      expect(statuses(t.grid)).toBe('RRRR');
      t.dm.undo();
      expect(statuses(t.grid)).toBe('DDDR');
    });

    it('T11 자손을 풀면 삭제 표시된 조상도 함께 풀리고 다른 형제는 그대로다', () => {
      const t = create(treeOptions());
      t.grid.removeItems(['p', 'q']);
      expect(t.grid.restoreItems(['child'])).toEqual(['p', 'child', 'leaf']);
      expect(statuses(t.grid)).toBe('RRRD');
      expect(() => t.grid.restoreItems(['missing'])).toThrow('Row not found');
    });

    it('softDeleteNewRows: false 이면 추가한 노드는 자손과 함께 빠지고 Undo 로 돌아온다', () => {
      const t = create(treeOptions({ softDeleteNewRows: false }));
      t.grid.createItem({ id: 'n1', name: 'n1' }, { rowId: 'q', position: 'inside' });
      t.grid.createItem({ id: 'n2', name: 'n2' }, { rowId: 'n1', position: 'inside' });

      t.grid.removeItems(['q']);
      expect(t.grid.getAllItems().map((item) => item.id)).toEqual(['p', 'child', 'leaf', 'q']);
      expect(t.grid.getItemStatus('q')).toBe('D');

      t.dm.undo();
      expect(t.grid.getAllItems().map((item) => item.id)).toEqual(['p', 'child', 'leaf', 'q', 'n1', 'n2']);
      expect(['q', 'n1', 'n2'].map((id) => t.grid.getItemStatus(id))).toEqual(['R', 'C', 'C']);
    });
  });

  it('그룹 그리드에서도 삭제 표시를 풀 수 있다', () => {
    const t = create({
      groupingFields: ['name'],
      items: [1, 2, 3].map((id) => ({ id, name: id < 3 ? 'A' : 'B', qty: String(id) })),
    });
    t.grid.removeItems([1]);
    expect(t.grid.restoreItems([1])).toEqual([1]);
    expect(t.grid.getItemStatus(1)).toBe('R');
    expect(t.grid.getChanges()).toEqual({ created: [], updated: [], deleted: [] });
  });

  it('T12 옵션이 없으면 soft 삭제의 기존 동작과 기본값이 그대로다', () => {
    const t = create();
    expect(t.main.options().deleteMode).toBe('soft');
    expect(t.main.options().softDeleteNewRows).toBe(true);
    expect(t.cell(0, 'name').classList.contains('dg-delete-enabled')).toBe(false);

    t.grid.removeItems([1, 1, 2]);
    expect(t.grid.getAllItems()).toHaveLength(4);
    expect(t.dm.getUndoHistoryCount()).toBe(1);
    t.dm.undo();
    expect(t.grid.getChangedItems()).toEqual([]);
    expect(t.grid.getItemById(1)[ROW_FIELD.PREV_STATUS]).toBeUndefined();
  });
});
