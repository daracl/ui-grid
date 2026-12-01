import { ItemStatusMap, ROW_FIELD } from '@/constants';
import type { GridOptions } from '@/types/GridOptions';

/** 트리 노드를 펼칠 때 하위 노드를 지연 로딩하는 동작을 확인한다. */
describe('트리 지연 로딩(lazyLoad)', () => {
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

  const create = (lazyLoad: (item: any, signal: AbortSignal) => Promise<any[]>) => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    const grid = DaraGrid.create(element, {
      width: 500,
      height: 300,
      rowIdField: 'id',
      tree: { idField: 'id', childrenField: 'children', lazyLoad },
      fields: [{ name: 'name', renderer: { type: 'tree' } }],
      items: [
        { id: 'A', name: 'folder', hasChildren: true },
        { id: 'B', name: 'file' },
      ],
    } as unknown as GridOptions);
    grids.push(grid);

    const gridMain = (grid as unknown as { gridMain: any }).gridMain;
    const dm = gridMain.config().dataManager;
    const view = () =>
      dm.getViewItems().map((v: any) => ({ id: v.id, depth: v.depth, isLeaf: v.isLeaf, loadState: v.loadState }));

    return { grid, gridMain, dm, view };
  };

  it('hasChildren 노드는 children이 없어도 폴더로 표시되고 펼치면 하위 노드를 불러온다', async () => {
    const lazyLoad = jest.fn().mockResolvedValue([
      { id: 'A-1', name: 'child1' },
      { id: 'A-2', name: 'child2', hasChildren: true },
    ]);
    const { gridMain, dm, view } = create(lazyLoad);

    expect(view()).toEqual([
      { id: 'A', depth: 0, isLeaf: false, loadState: 'none' },
      { id: 'B', depth: 0, isLeaf: true, loadState: undefined },
    ]);

    const loaded = gridMain.loadTreeChildren('A');
    expect(dm.getLoadState('A')).toBe('loading');
    await expect(loaded).resolves.toBe(true);

    expect(lazyLoad).toHaveBeenCalledTimes(1);
    expect(lazyLoad.mock.calls[0][0].id).toBe('A');
    expect(view()).toEqual([
      { id: 'A', depth: 0, isLeaf: false, loadState: 'loaded' },
      { id: 'A-1', depth: 1, isLeaf: true, loadState: undefined },
      { id: 'A-2', depth: 1, isLeaf: false, loadState: 'none' },
      { id: 'B', depth: 0, isLeaf: true, loadState: undefined },
    ]);

    // 불러온 행은 조회 상태이며 이력에 기록되지 않는다.
    expect(dm.getRowItem('A-1')[ROW_FIELD.CUD]).toBe(ItemStatusMap.READ);
    expect(dm.getChangedItems()).toHaveLength(0);
    expect(dm.canUndo()).toBe(false);

    // 로드된 노드는 다시 로드하지 않고 접기/펼치기만 한다.
    gridMain.toggleTreeRow('A');
    expect(view().map((v: { id: string }) => v.id)).toEqual(['A', 'B']);
    gridMain.toggleTreeRow('A');
    expect(view().map((v: { id: string }) => v.id)).toEqual(['A', 'A-1', 'A-2', 'B']);
    expect(lazyLoad).toHaveBeenCalledTimes(1);
  });

  it('빈 결과를 받으면 파일 노드가 된다', async () => {
    const { gridMain, view } = create(jest.fn().mockResolvedValue([]));
    await gridMain.loadTreeChildren('A');
    expect(view()[0]).toEqual({ id: 'A', depth: 0, isLeaf: true, loadState: 'loaded' });
  });

  it('로드 실패 시 접힌 폴더로 남고 다시 펼치면 재시도한다', async () => {
    const lazyLoad = jest
      .fn()
      .mockRejectedValueOnce(new Error('fail'))
      .mockResolvedValueOnce([{ id: 'A-1', name: 'child1' }]);
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const { gridMain, dm, view } = create(lazyLoad);

    gridMain.expandRow('A');
    await Promise.resolve();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(dm.getLoadState('A')).toBe('error');
    expect(view()[0]).toMatchObject({ id: 'A', isLeaf: false });
    expect(dm.getViewItems()[0].expanded).toBe(0);

    await gridMain.loadTreeChildren('A');
    expect(view().map((v: { id: string }) => v.id)).toEqual(['A', 'A-1', 'B']);
    errorSpy.mockRestore();
  });

  it('로딩 중 중복 요청은 무시하고, setItems 이후 도착한 응답은 버린다', async () => {
    let resolveLoad: (items: any[]) => void = () => undefined;
    let signal: AbortSignal | undefined;
    const lazyLoad = jest.fn((_item: any, s: AbortSignal) => {
      signal = s;
      return new Promise<any[]>((resolve) => {
        resolveLoad = resolve;
      });
    });
    const { grid, gridMain, view } = create(lazyLoad);

    const pending = gridMain.loadTreeChildren('A');
    await Promise.resolve();
    gridMain.toggleTreeRow('A');
    expect(lazyLoad).toHaveBeenCalledTimes(1);

    grid.setItems([{ id: 'X', name: 'new' }]);
    expect(signal?.aborted).toBe(true);

    resolveLoad([{ id: 'A-1', name: 'late' }]);
    await expect(pending).resolves.toBe(false);
    expect(view().map((v: { id: string }) => v.id)).toEqual(['X']);
  });

  it('undo/redo 이후에도 로드하지 않은 폴더는 폴더로 유지된다', () => {
    const { grid, dm, view } = create(jest.fn().mockResolvedValue([]));
    grid.addItems([{ id: 'C', name: 'added' }], { position: 'after' } as never);
    expect(dm.undo()).toBe(true);
    expect(dm.redo()).toBe(true);
    expect(dm.undo()).toBe(true);
    expect(view()[0]).toEqual({ id: 'A', depth: 0, isLeaf: false, loadState: 'none' });
  });
});
