import type { GridOptions } from '@/types/GridOptions';

/** 트리 노드 이동(TreeDataManager.moveNodes / canMoveNodes) 을 확인한다. */
describe('트리 노드 이동', () => {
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

  // A[ A1[ A11, A12 ], A2, A3 ], B[ B1, B2 ], C
  const nestedItems = () => [
    {
      id: 'a',
      name: 'A',
      children: [
        { id: 'a1', name: 'A1', children: [{ id: 'a11', name: 'A11' }, { id: 'a12', name: 'A12' }] },
        { id: 'a2', name: 'A2' },
        { id: 'a3', name: 'A3' },
      ],
    },
    { id: 'b', name: 'B', children: [{ id: 'b1', name: 'B1' }, { id: 'b2', name: 'B2' }] },
    { id: 'c', name: 'C' },
  ];

  const flatItems = () => [
    { id: 'a', pid: null, name: 'A' },
    { id: 'a1', pid: 'a', name: 'A1' },
    { id: 'a11', pid: 'a1', name: 'A11' },
    { id: 'a12', pid: 'a1', name: 'A12' },
    { id: 'a2', pid: 'a', name: 'A2' },
    { id: 'a3', pid: 'a', name: 'A3' },
    { id: 'b', pid: null, name: 'B' },
    { id: 'b1', pid: 'b', name: 'B1' },
    { id: 'b2', pid: 'b', name: 'B2' },
    { id: 'c', pid: null, name: 'C' },
  ];

  const create = (flat = false, expandDepth = 5) => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    const grid = DaraGrid.create(element, {
      width: 500,
      height: 600,
      rowIdField: 'id',
      tree: flat
        ? { idField: 'id', parentIdField: 'pid', isFlatData: true, expandDepth }
        : { idField: 'id', childrenField: 'children', expandDepth },
      fields: [{ name: 'name', renderer: { type: 'tree' } }, { name: 'id' }],
      items: flat ? flatItems() : nestedItems(),
    } as unknown as GridOptions);
    grids.push(grid);

    const dm = (grid as unknown as { gridMain: any }).gridMain.config().dataManager;

    /** 트리 전체를 "A[A1[A11 A12] A2 A3] B[B1 B2] C" 형태로 나타낸다. */
    const tree = () => {
      const walk = (nodes: any[]): string =>
        nodes
          .map((node) => {
            const name = dm.getRowItem(node.id).name;
            return node.children?.length ? `${name}[${walk(node.children)}]` : name;
          })
          .join(' ');
      return walk(dm.originalTreeItems);
    };
    /** 화면에 보이는 행: "이름:깊이" */
    const view = () => dm.getViewItems().map((item: any) => `${dm.getRowItem(item.id).name}:${item.depth}`).join(' ');
    const node = (id: string) => dm.getAllTreeViewItems().find((item: any) => item.id === id);

    return { grid, dm, tree, view, node };
  };

  const INITIAL = 'A[A1[A11 A12] A2 A3] B[B1 B2] C';

  it('같은 부모 안에서 앞·뒤로 옮긴다', () => {
    const { dm, tree, view } = create();

    expect(dm.moveNodes(['a2'], 'a3', 'after')).toEqual(['a2']);
    expect(tree()).toBe('A[A1[A11 A12] A3 A2] B[B1 B2] C');

    expect(dm.moveNodes(['a2'], 'a1', 'before')).toEqual(['a2']);
    expect(tree()).toBe('A[A2 A1[A11 A12] A3] B[B1 B2] C');
    expect(view()).toBe('A:0 A2:1 A1:1 A11:2 A12:2 A3:1 B:0 B1:1 B2:1 C:0');
  });

  it('부모 노드는 자손과 함께 옮긴다', () => {
    const { dm, tree, view } = create();

    expect(dm.moveNodes(['b'], 'c', 'after')).toEqual(['b']);
    expect(tree()).toBe('A[A1[A11 A12] A2 A3] C B[B1 B2]');
    expect(view()).toBe('A:0 A1:1 A11:2 A12:2 A2:1 A3:1 C:0 B:0 B1:1 B2:1');
  });

  it('옮긴 순서는 접었다 펴도 유지되고 원본 행 순서에도 반영된다', () => {
    const { grid, dm, tree } = create();

    dm.moveNodes(['a2'], 'a3', 'after');
    grid.collapseAll();
    grid.expandAll();

    expect(tree()).toBe('A[A1[A11 A12] A3 A2] B[B1 B2] C');
    expect(grid.getAllItems().map((item) => item.name).join(' ')).toBe('A A1 A11 A12 A3 A2 B B1 B2 C');
  });

  it('allowChangeParent 가 false 이면 다른 부모로 옮기지 않는다', () => {
    const { dm, tree } = create();

    expect(dm.canMoveNodes(['a2'], 'b1', 'after')).toBe(false);
    expect(dm.canMoveNodes(['a2'], 'b', 'inside')).toBe(false);
    expect(dm.moveNodes(['a2'], 'b1', 'after')).toEqual([]);
    expect(tree()).toBe(INITIAL);
  });

  it('allowChangeParent 가 true 이면 다른 부모로 옮기고 깊이를 고친다', () => {
    const { dm, tree, node } = create();

    expect(dm.moveNodes(['a1'], 'b1', 'after', true)).toEqual(['a1']);
    expect(tree()).toBe('A[A2 A3] B[B1 A1[A11 A12] B2] C');
    expect(node('a1')).toMatchObject({ pid: 'b', depth: 1 });
    expect(node('a11')).toMatchObject({ pid: 'a1', depth: 2 });

    // 최상위로 꺼내면 깊이가 0부터 다시 매겨진다
    expect(dm.moveNodes(['a1'], 'c', 'after', true)).toEqual(['a1']);
    expect(tree()).toBe('A[A2 A3] B[B1 B2] C A1[A11 A12]');
    expect(node('a1')).toMatchObject({ depth: 0 });
    expect(node('a11')).toMatchObject({ depth: 1 });
  });

  it('inside 는 마지막 자식으로 넣고 부모를 펼치며, 리프였던 노드는 폴더가 된다', () => {
    const { dm, tree, node, view } = create(false, 0);

    expect(dm.moveNodes(['b'], 'c', 'inside', true)).toEqual(['b']);
    expect(tree()).toBe('A[A1[A11 A12] A2 A3] C[B[B1 B2]]');
    expect(node('c')).toMatchObject({ isLeaf: false });
    expect(node('c').expanded).toBeGreaterThan(0);
    expect(view()).toBe('A:0 C:0 B:1');
  });

  it('마지막 자식이 빠져나간 부모는 리프가 된다', () => {
    const { dm, node } = create();

    dm.moveNodes(['b1', 'b2'], 'c', 'after', true);

    expect(node('b')).toMatchObject({ isLeaf: true, expanded: 0 });
    expect(node('b').children).toHaveLength(0);
  });

  it('자기 자신이나 자기 자손 쪽으로는 옮길 수 없다', () => {
    const { dm, tree } = create();

    expect(dm.canMoveNodes(['a'], 'a', 'inside', true)).toBe(false);
    expect(dm.canMoveNodes(['a'], 'a11', 'after', true)).toBe(false);
    expect(dm.canMoveNodes(['a'], 'a1', 'inside', true)).toBe(false);
    expect(dm.moveNodes(['a'], 'a11', 'after', true)).toEqual([]);
    expect(tree()).toBe(INITIAL);
  });

  it('제자리이면 옮기지 않는다', () => {
    const { dm, tree } = create();

    expect(dm.canMoveNodes(['a2'], 'a1', 'after')).toBe(false);
    expect(dm.canMoveNodes(['a2'], 'a3', 'before')).toBe(false);
    expect(dm.canMoveNodes(['a3'], 'a', 'inside', true)).toBe(false);
    expect(dm.moveNodes(['a2'], 'a3', 'before')).toEqual([]);
    expect(tree()).toBe(INITIAL);
  });

  it('여러 노드를 옮길 때 조상이 함께 선택된 노드는 조상을 따라간다', () => {
    const { dm, tree } = create();

    expect(dm.moveNodes(['a11', 'a1', 'a3'], 'b2', 'after', true)).toEqual(['a1', 'a3']);
    expect(tree()).toBe('A[A2] B[B1 B2 A1[A11 A12] A3] C');
  });

  it('없는 행이나 없는 기준 행은 무시한다', () => {
    const { dm, tree } = create();

    expect(dm.moveNodes(['nope'], 'a3', 'after')).toEqual([]);
    expect(dm.moveNodes(['a2'], 'nope', 'after')).toEqual([]);
    expect(tree()).toBe(INITIAL);
  });

  it('평탄 데이터는 부모가 바뀌면 부모 ID 필드를 고친다', () => {
    const { dm, tree } = create(true);

    expect(tree()).toBe(INITIAL);

    dm.moveNodes(['a2'], 'b', 'inside', true);
    expect(tree()).toBe('A[A1[A11 A12] A3] B[B1 B2 A2] C');
    expect(dm.getRowItem('a2').pid).toBe('b');

    dm.moveNodes(['a2'], 'c', 'after', true);
    expect(dm.getRowItem('a2').pid).toBeNull();

    // 같은 부모 안에서 순서만 바꾸면 부모 ID 는 그대로다
    dm.moveNodes(['b2'], 'b1', 'before');
    expect(dm.getRowItem('b2').pid).toBe('b');
  });

  it('미리 만든 색인으로 확인한 결과는 색인 없이 확인한 결과와 같다', () => {
    const { dm } = create();
    const index = dm.createMoveIndex();
    const ids = ['a', 'a1', 'a11', 'a12', 'a2', 'a3', 'b', 'b1', 'b2', 'c'];

    for (const moveId of ids) {
      for (const targetId of ids) {
        for (const position of ['before', 'after', 'inside']) {
          for (const allowChangeParent of [false, true]) {
            expect(dm.canMoveNodes([moveId], targetId, position, allowChangeParent, index)).toBe(
              dm.canMoveNodes([moveId], targetId, position, allowChangeParent),
            );
          }
        }
      }
    }
  });
});
