import type { SearchMode } from '@/types/Common';
import type { CustomSortingCallback, GridOptions } from '@/types/GridOptions';
import type { GridMain } from '@/view/GridMain';
import { ItemStatusMap, ROW_FIELD } from '@/constants';

describe('데이터 변경과 공개 조회·정렬 계약', () => {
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

  const create = (extra: Record<string, unknown> = {}) => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    const grid = DaraGrid.create(element, {
      width: 640,
      height: 320,
      rowIdField: 'id',
      fields: [
        { name: 'category', width: 160 },
        { name: 'amount', width: 100 },
      ],
      items: [
        { id: 'a', category: 'A', amount: 5 },
        { id: 'b', category: 'A', amount: 3 },
        { id: 'c', category: 'B', amount: 2 },
      ],
      deleteMode: 'hard',
      ...extra,
    } as unknown as GridOptions);
    grids.push(grid);
    const main = (grid as unknown as { gridMain: GridMain }).gridMain;
    return { grid, main, manager: main.config().dataManager, element };
  };

  const grouping = { groupingFields: ['category'], groupSummaryFields: [{ field: 'amount', expression: 'sum' }] };
  it('updateItems는 ID로 부분 행만 갱신하고 편집 이력과 상태를 유지한다', () => {
    const { grid, manager } = create();
    const row = grid.getItemById('a');
    const status = row[ROW_FIELD.CUD];
    expect(grid.updateItems([{ id: 'a', amount: 8 }, { id: 'b', category: 'B' }])).toBe(2);
    expect(grid.getItemById('a')).toBe(row);
    expect(row.amount).toBe(8);
    expect(row.category).toBe('A');
    expect(row[ROW_FIELD.CUD]).toBe(status);
    expect(manager.getUndoHistoryCount()).toBe(0);
    expect(grid.updateItems([{ id: 'a', amount: 8 }])).toBe(0);
    expect(() => grid.updateItems([{ id: 'a', amount: 9 }, { id: 'missing', amount: 1 }])).toThrow('Row not found');
    expect(row.amount).toBe(8);
    expect(() => grid.updateItems([{ id: 'a', [ROW_FIELD.ID]: 'other' }])).toThrow('internal fields');
    expect(() => grid.updateItems([{ id: 'a' }, { id: 'a' }])).toThrow('unique row IDs');
  });

  it('updateItems는 그룹 합계를 갱신하고 ID 설정이 없으면 거부한다', () => {
    const { grid, manager } = create(grouping);
    expect(grid.updateItems([{ id: 'a', amount: 8 }])).toBe(1);
    expect(manager.getViewItems().find((item) => item.groupRowType === 'grandSummary')?.groupSums?.amount).toBe(13);
    const other = create({ rowIdField: '' });
    expect(() => other.grid.updateItems([{ id: 'a', amount: 8 }])).toThrow('requires rowIdField');
  });

  it('extractRowId는 내부 ID만 반환하며 조회 복사본과 ID 없는 입력을 구별한다', () => {
    const { grid } = create({ items: [{ id: 0 }, { id: 'a' }] });
    expect(DaraGrid.extractRowId(grid.getItemById(0))).toBe(0);
    expect(grid.extractRowId(grid.getItemById(0))).toBe(0);
    expect(DaraGrid.extractRowId(grid.getItemById('a'))).toBe('a');
    expect(DaraGrid.extractRowId(grid.getItems()[0])).toBeUndefined();
    expect(DaraGrid.extractRowId(grid.getAllItems()[0])).toBeUndefined();
    expect(DaraGrid.extractRowId({ id: 'user-id' })).toBeUndefined();
    expect(DaraGrid.extractRowId({ [ROW_FIELD.ID]: false })).toBeUndefined();
    expect(DaraGrid.extractRowId(null)).toBeUndefined();
    expect(grid.extractRowId(null)).toBeUndefined();
    expect(DaraGrid.extractRowId(undefined)).toBeUndefined();
  });

  it('dependent는 최신 행 조건으로 편집기를 선택하고 붙여넣기 검증과 취소를 유지한다', () => {
    const change = jest.fn(({ value }) => value !== 'cancel');
    const { grid, main, manager } = create({
      editable: true,
      fields: [
        { name: 'category', width: 160 },
        {
          name: 'amount',
          width: 100,
          editable: true,
          editRenderer: {
            type: 'dependent',
            change,
            cases: [{ condition: ({ item }: any) => item.category === 'A', renderer: { type: 'number', required: true } }],
            fallback: { type: 'text' },
          },
        },
      ],
    });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    const category = main.config().currentFields.find((field) => field.name === 'category')!;
    const editor = field.$editRenderer;
    const a = manager.getRowItem('a');
    const c = manager.getRowItem('c');
    const event = new Event('paste');
    expect(editor.setValue(event, a, '', false)).toBe(false);
    expect(a.amount).toBe(5);
    editor.setValue(event, c, 'text', false);
    expect(c.amount).toBe('text');
    editor.setValue(event, c, 'cancel', false);
    expect(c.amount).toBe('text');
    manager.setChangeValue(a, category, 'B');
    editor.setValue(event, a, '', false);
    expect(a.amount).toBe('');
    manager.undo();
    manager.undo();
    expect(a.category).toBe('A');
    expect(editor.setValue(event, a, '', false)).toBe(false);
    expect(field.editRenderer.type).toBe('dependent');
    expect(grid.getItemById('c').amount).toBe('text');
  });

  it('dependent는 행별 편집 UI를 선택하고 조건이 겹치면 첫 번째를 사용한다', () => {
    const { main, manager, element } = create({
      editable: true,
      fields: [{ name: 'amount', width: 100, editable: true, editRenderer: {
        type: 'dependent',
        cases: [
          { condition: ({ item }: any) => item.category === 'A', renderer: { type: 'number' } },
          { condition: () => true, renderer: { type: 'date' } },
        ],
      } }],
    });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    const cell = element.querySelector('.dg-body .dg-cell') as HTMLElement;
    const info = { item: manager.getRowItem('a'), field, c: 0, rowIndex: 0 } as any;
    field.$editRenderer.render(info, cell);
    expect(document.activeElement?.getAttribute('type')).toBe('number');
    document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    field.$editRenderer.render({ ...info, item: manager.getRowItem('c'), rowIndex: 2 }, cell);
    expect(document.activeElement?.getAttribute('type')).toBe('date');
    document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(manager.getRowItem('a').amount).toBe(5);
  });

  it('dependent는 반복 편집에서 내부 편집기를 재사용하고 destroy 시 레이어를 정리한다', () => {
    const { grid, main, manager, element } = create({
      editable: true,
      fields: [{ name: 'amount', width: 100, editable: true, editRenderer: {
        type: 'dependent',
        cases: [{ condition: ({ item }: any) => item.category === 'A', renderer: { type: 'number' } }],
        fallback: { type: 'text' },
      } }],
    });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    const cell = element.querySelector('.dg-body .dg-cell') as HTMLElement;
    const info = { item: manager.getRowItem('a'), field, c: 0, rowIndex: 0 } as any;
    const layer = main.getRendererLayerElement();
    field.$editRenderer.render(info, cell);
    const numberInput = layer.querySelector('input[type="number"]');
    expect(numberInput).not.toBeNull();
    for (let i = 0; i < 10; i++) field.$editRenderer.render(info, cell);
    expect(layer.querySelectorAll('input[type="number"]')).toHaveLength(1);
    numberInput?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    field.$editRenderer.render({ ...info, item: manager.getRowItem('c'), rowIndex: 2 }, cell);
    expect(layer.querySelectorAll('input')).toHaveLength(2);
    grid.destroy();
    expect(layer.querySelectorAll('input')).toHaveLength(0);
    expect(layer.childElementCount).toBe(0);
  });

  const tree = {
    tree: { idField: 'id', childrenField: 'children' },
    items: [
      { id: 'p', category: 'A', children: [{ id: 'child', category: 'A', children: [{ id: 'leaf', category: 'B' }] }] },
      { id: 'q', category: 'C' },
    ],
  };
  // 트리 입력은 라이브러리가 children을 정규화하므로 테스트마다 새로 만든다.
  const treeOptions = () => JSON.parse(JSON.stringify(tree));

  it('트리 soft 삭제는 자손을 보존하며 한 번의 Undo/Redo로 상태를 복원한다', () => {
    const { grid, manager } = create({ ...treeOptions(), deleteMode: 'soft' });
    grid.removeItems(['p', 'child', 'p']);
    expect(grid.getAllItems().map((item) => item.id)).toEqual(['p', 'child', 'leaf', 'q']);
    expect(grid.getChangedItems().map((item) => item.id)).toEqual(['p', 'child', 'leaf']);
    expect(manager.getUndoHistoryCount()).toBe(1);
    expect(manager.undo()).toBe(true);
    expect(grid.getChangedItems()).toEqual([]);
    expect(manager.redo()).toBe(true);
    expect(grid.getItemById('leaf')[ROW_FIELD.CUD]).toBe(ItemStatusMap.DELETE);
  });

  it.each([false, true])('잘못된 soft 삭제는 데이터와 기존 이력을 보존한다 (트리: %s)', (isTree) => {
    const { grid, manager, main } = create({ ...(isTree ? treeOptions() : {}), deleteMode: 'soft' });
    const id = isTree ? 'p' : 'a';
    const field = main.config().currentFields.find((field) => field.name === 'category')!;
    manager.setChangeValue(grid.getItemById(id), field, 'changed');
    expect(() => grid.removeItems([id, 'missing'])).toThrow('Row not found');
    expect(grid.getItemById(id)[ROW_FIELD.CUD]).toBe(ItemStatusMap.MODIFY);
    expect(manager.getUndoHistoryCount()).toBe(1);
    manager.undo();
    expect(grid.getItemById(id).category).toBe('A');
  });

  it.each([false, true])('hard 삭제의 순서·체크·합계를 Undo/Redo로 복원한다 (그룹: %s)', (grouped) => {
    const { grid, manager } = create(grouped ? grouping : {});
    manager.setItemChecked('b', true);
    grid.removeItems(['b', 'c']);
    expect(grid.getItems().map((item) => item.id)).toEqual(['a']);
    expect(manager.getUndoHistoryCount()).toBe(1);
    expect(manager.getCheckedCount()).toBe(0);
    for (let i = 0; i < 2; i++) {
      expect(manager.undo()).toBe(true);
      expect(grid.getItems().map((item) => item.id)).toEqual(['a', 'b', 'c']);
      expect(manager.isItemChecked('b')).toBe(true);
      if (grouped)
        expect(manager.getViewItems().find((item) => item.groupRowType === 'grandSummary')?.groupSums?.amount).toBe(10);
      expect(manager.redo()).toBe(true);
      expect(grid.getAllItems().map((item) => item.id)).toEqual(['a']);
      expect(manager.getCheckedCount()).toBe(0);
    }
  });

  it('트리 hard 삭제를 반복 복원해도 접힘 상태와 자손 구조를 유지한다', () => {
    const { grid, manager } = create(treeOptions());
    manager.setItemChecked('leaf', true);
    grid.removeItems(['p', 'child']);
    expect(grid.getAllItems().map((item) => item.id)).toEqual(['q']);
    expect(manager.getUndoHistoryCount()).toBe(1);
    for (let i = 0; i < 2; i++) {
      manager.undo();
      expect(grid.getItems().map((item) => item.id)).toEqual(['p', 'q']);
      expect(grid.getAllItems().map((item) => item.id)).toEqual(['p', 'child', 'leaf', 'q']);
      expect(manager.isItemChecked('leaf')).toBe(true);
      grid.expandAll();
      expect(grid.getItems().map((item) => item.id)).toEqual(['p', 'child', 'leaf', 'q']);
      manager.redo();
      expect(grid.getAllItems().map((item) => item.id)).toEqual(['q']);
    }
  });

  it.each([false, true])('변경·Undo/Redo 후에도 검색 필터와 정렬을 유지한다 (그룹: %s)', (grouped) => {
    const { grid, manager, main } = create(grouped ? grouping : {});
    grid.search('A', { searchFields: ['category'], hideNonMatched: true } as SearchMode);
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    manager.dataSort(
      [{ name: 'amount', field, ascOrder: true, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );
    grid.addItems([
      { id: 'hidden', category: 'C', amount: 0 },
      { id: 'new', category: 'A', amount: 1 },
    ]);
    expect(grid.getItems().map((item) => item.id)).toEqual(['new', 'b', 'a']);
    grid.removeItems(['b']);
    expect(grid.getItems().map((item) => item.id)).toEqual(['new', 'a']);
    expect(main.config().searchMatchInfo.matchCount).toBe(2);
    manager.undo();
    expect(grid.getItems().map((item) => item.id)).toEqual(['new', 'b', 'a']);
    manager.redo();
    expect(grid.getItems().map((item) => item.id)).toEqual(['new', 'a']);
  });

  it('같은 검색어의 숨김 옵션 변경을 재검색에 반영한다', () => {
    const { grid } = create();
    grid.search('A', { searchFields: ['category'], hideNonMatched: false } as SearchMode);
    expect(grid.getItems()).toHaveLength(3);
    grid.search('A', { searchFields: ['category'], hideNonMatched: true } as SearchMode);
    expect(grid.getItems().map((item) => item.id)).toEqual(['a', 'b']);
    grid.search('A', { searchFields: ['category'], hideNonMatched: false } as SearchMode);
    expect(grid.getItems()).toHaveLength(3);
  });

  it('요약은 한 번 그릴 때 행 목록을 한 번만 복사하고 변경을 반영한다', () => {
    const seen: Record<string, unknown>[][] = [];
    const callback = (rows: Record<string, unknown>[]) => {
      seen.push(rows);
      return rows.length;
    };
    const { grid, manager, main, element } = create({
      summary: {
        items: [[
          { name: 'category', expression: callback },
          { name: 'amount', expression: 'sum' },
        ]],
      },
    });
    const texts = () => Array.from(element.querySelectorAll('.dg-summary [data-cell-position]'), (el) => el.textContent?.trim());
    expect(texts()).toEqual(expect.arrayContaining(['3', '10']));
    // 사용자 함수는 내부 필드를 뺀 복사본을 받는다
    expect(Object.keys(seen[0][0]).some((key) => key.startsWith('_dg'))).toBe(false);
    expect(seen[0][0]).not.toBe(grid.getItemById('a'));

    const copy = jest.spyOn(manager, 'getAllRowItems');
    main.getSummary().drawData();
    expect(copy).toHaveBeenCalledTimes(1);

    grid.updateItems([{ id: 'a', amount: 15 }]);
    grid.addItems([{ id: 'd', category: 'C', amount: 1 }]);
    expect(texts()).toEqual(expect.arrayContaining(['4', '21']));
  });

  it('정렬 중 소량 수정과 검색은 전체를 다시 정렬하지 않고도 정렬 결과를 유지한다', () => {
    const { grid, manager, main } = create();
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    manager.dataSort(
      [{ name: 'amount', field, ascOrder: true, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );
    const ids = () => grid.getItems().map((item) => item.id);
    expect(ids()).toEqual(['c', 'b', 'a']);

    const sortItems = jest.spyOn(manager as never, 'sortItems');
    // 정렬 키가 아닌 필드만 바뀌면 순서를 그대로 둔다
    grid.updateItems([{ id: 'a', category: 'Z' }]);
    expect(ids()).toEqual(['c', 'b', 'a']);
    // 정렬 키가 바뀐 행만 다시 배치한다
    grid.updateItems([{ id: 'a', amount: 1 }]);
    expect(ids()).toEqual(['a', 'c', 'b']);
    // 같은 값은 원래 순서(b, c)를 따른다
    grid.updateItems([{ id: 'b', amount: 2 }]);
    expect(ids()).toEqual(['a', 'b', 'c']);
    grid.updateItems([{ id: 'a', amount: 9 }, { id: 'c', amount: 0 }]);
    expect(ids()).toEqual(['c', 'b', 'a']);

    // 검색 결과도 정렬 순서를 유지한다
    grid.search('A', { searchFields: ['category'], hideNonMatched: true } as SearchMode);
    expect(ids()).toEqual(['b']);
    grid.updateItems([{ id: 'a', category: 'A' }]);
    expect(ids()).toEqual(['b', 'a']);
    grid.search('', {} as SearchMode);
    expect(ids()).toEqual(['c', 'b', 'a']);
    expect(sortItems).not.toHaveBeenCalled();

    // 다시 정렬한 결과와 같다
    manager.dataSort(
      [{ name: 'amount', field, ascOrder: true, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );
    expect(ids()).toEqual(['c', 'b', 'a']);
  });

  it('정렬 중 무작위 추가·수정·삭제·검색 결과가 처음부터 정렬한 결과와 같다', () => {
    let seed = 7;
    const random = (max: number) => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed % max;
    };
    const row = (id: number) => ({ id, category: random(2) ? 'A' : 'B', amount: random(5) });
    const { grid, manager, main } = create({ items: Array.from({ length: 60 }, (_, i) => row(i)) });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    manager.dataSort(
      [{ name: 'amount', field, ascOrder: false, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );

    let nextId = 1000;
    let keyword = '';
    for (let step = 0; step < 120; step++) {
      const all = grid.getAllItems();
      const target = all[random(all.length)].id;
      const action = random(6);
      if (action === 0) grid.addItems([row(nextId++)]);
      else if (action === 1) grid.removeItems([target]);
      else if (action === 2) grid.updateItems([{ id: target, amount: random(5) }]);
      else if (action === 3) grid.updateItems([{ id: target, category: random(2) ? 'A' : 'B' }]);
      else if (action === 4) grid.updateItems(all.slice(0, 3).map((item) => ({ id: item.id, amount: random(5), category: 'A' })));
      else {
        keyword = keyword ? '' : 'A';
        grid.search(keyword, { searchFields: ['category'], hideNonMatched: true } as SearchMode);
      }

      // 원래 순서의 전체 행을 검색 조건으로 거른 뒤 안정 정렬한 결과와 비교한다
      const expected = grid.getAllItems()
        .filter((item) => !keyword || item.category === 'A')
        .sort((a, b) => b.amount - a.amount)
        .map((item) => item.id);
      expect(grid.getItems().map((item) => item.id)).toEqual(expected);
    }
  });

  it('searchFields 를 문자열로 주든 배열로 주든 같은 조건으로 본다', () => {
    const { grid, manager } = create();
    const getSearchData = jest.spyOn(manager as never, 'getSearchData');
    grid.search('A', { searchFields: ['category'] } as SearchMode);
    expect(getSearchData).toHaveBeenCalledTimes(1);
    grid.search('A', { searchFields: 'category' } as SearchMode);
    grid.search('A', { searchFields: ['category'] } as SearchMode);
    expect(getSearchData).toHaveBeenCalledTimes(1);
    grid.search('A', { searchFields: 'amount' } as SearchMode);
    expect(getSearchData).toHaveBeenCalledTimes(2);
  });

  it.each([false, true])('페이징 개수·필터·정렬과 전체 조회를 함께 유지한다 (그룹: %s)', (grouped) => {
    const { grid, manager, main } = create({
      ...(grouped ? grouping : {}),
      footer: { enabled: true, paging: { enabled: true } },
      paging: { page: 1, pageSize: 1 },
    });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    grid.search('A', { searchFields: ['category'], hideNonMatched: true } as SearchMode);
    manager.dataSort(
      [{ name: 'amount', field, ascOrder: true, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );
    grid.addItems([{ id: 'new', category: 'A', amount: 1 }]);
    expect(main.config().paging.totalCount).toBe(3);
    expect(grid.getItems().map((item) => item.id)).toEqual(['new']);
    main.getFooter().goPage(2);
    expect(grid.getItems().map((item) => item.id)).toEqual(['b']);
    expect(grid.getAllItems().map((item) => item.id)).toEqual(['a', 'b', 'c', 'new']);
    grid.removeItems(['b']);
    expect(main.config().paging.totalCount).toBe(2);
    manager.undo();
    expect(main.config().paging.totalCount).toBe(3);
    expect(grid.getAllItems().map((item) => item.id)).toEqual(['a', 'b', 'c', 'new']);
  });

  it('비어 있는 페이지에 추가해도 설정한 페이지 크기를 유지한다', () => {
    const { grid, main } = create({ footer: { enabled: true, paging: { enabled: true } }, paging: { pageSize: 10 } });
    grid.removeItems(['a', 'b', 'c']);
    expect(main.config().paging.totalCount).toBe(0);
    expect(document.querySelector('.dg-paging')?.textContent).toBe('');
    grid.addItems([{ id: 'new', amount: 1 }]);
    expect(main.config().paging.pageSize).toBe(10);
    expect(main.config().paging.totalCount).toBe(1);
    expect(grid.getItems()).toHaveLength(1);
    expect(document.querySelector('.dg-paging .active')?.textContent).toBe('1');
  });

  it('데이터가 없으면 페이지 번호를 표시하지 않는다', () => {
    const { main } = create({
      items: [],
      footer: { enabled: true, paging: { enabled: true } },
      paging: { page: 1, pageSize: 20, totalCount: 0 },
    });
    expect(main.config().paging.totalPages).toBe(0);
    expect(document.querySelector('.dg-paging')?.textContent).toBe('');
  });

  it.each([false, true])('외부 이력 묶음 안의 여러 삭제도 원래 순서로 복원한다 (트리: %s)', (isTree) => {
    const { grid, manager } = create(isTree ? treeOptions() : {});
    manager.beginHistory();
    grid.removeItems([isTree ? 'child' : 'b']);
    grid.removeItems([isTree ? 'p' : 'a']);
    manager.commitHistory();
    expect(manager.getUndoHistoryCount()).toBe(1);
    manager.undo();
    expect(grid.getAllItems().map((item) => item.id)).toEqual(isTree ? ['p', 'child', 'leaf', 'q'] : ['a', 'b', 'c']);
    manager.redo();
    expect(grid.getAllItems().map((item) => item.id)).toEqual(isTree ? ['q'] : ['c']);
  });

  it('페이지를 여러 번 이동한 뒤 추가해도 현재 페이지를 유지한다', () => {
    const { grid, main } = create({ footer: { enabled: true, paging: { enabled: true } }, paging: { pageSize: 1 } });
    main.getFooter().goPage(2);
    main.getFooter().goPage(3);
    grid.addItems([{ id: 'd' }]);
    expect(main.config().paging.page).toBe(3);
    expect(grid.getItems().map((item) => item.id)).toEqual(['c']);
  });

  it('외부 페이징은 전체 개수와 로드한 현재 페이지를 보존한다', () => {
    const { grid, main } = create({
      footer: { enabled: true, paging: { enabled: true, callback: jest.fn() } },
      paging: { page: 2, pageSize: 3, totalCount: 30 },
    });
    expect(grid.getItems()).toHaveLength(3);
    expect(grid.getAllItems()).toHaveLength(3);
    expect(main.config().paging.totalCount).toBe(30);
  });

  it('전체 조회는 접힌 자손을 포함하고 반환 행 수정이 원본에 전달되지 않는다', () => {
    const { grid } = create(treeOptions());
    expect(grid.getItems()).toHaveLength(2);
    const all = grid.getAllItems();
    expect(all).toHaveLength(4);
    expect(Object.keys(all[0]).some((key) => key.startsWith('_dg$'))).toBe(false);
    all[0].category = 'edited';
    expect(grid.getItemById('p').category).toBe('A');
  });

  it.each([false, true])('사용자 정렬은 실제 행과 기존 ViewItem 반환을 지원한다 (기존 반환: %s)', (legacy) => {
    const custom: CustomSortingCallback = (rows) =>
      rows.sort((a, b) => a.amount - b.amount).map((row) => (legacy ? { id: row[ROW_FIELD.ID], sortOrder: 0 } : row));
    const { grid, manager, main } = create({
      rowIdField: 'key',
      items: [
        { key: 0, id: 'unrelated', amount: 5 },
        { key: 1, id: 'other', amount: 1 },
      ],
      header: { sort: { customSorting: custom } },
    });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    manager.dataSort(
      [{ name: 'amount', field, ascOrder: true, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );
    expect(grid.getItems().map((item) => item.key)).toEqual([1, 0]);
  });

  it('사용자 정렬은 트리 형제별로 적용하고 이후 펼침에도 순서를 유지한다', () => {
    const custom: CustomSortingCallback = (rows) => rows.reverse();
    const { grid, manager, main } = create({ ...treeOptions(), header: { sort: { customSorting: custom } } });
    const field = main.config().currentFields.find((field) => field.name === 'category')!;
    manager.dataSort(
      [{ name: 'category', field, ascOrder: true, sortCell: field.$colSeq }],
      grid.getOptions().header.sort,
    );
    grid.expandAll();
    expect(grid.getItems().map((item) => item.id)).toEqual(['q', 'p', 'child', 'leaf']);
  });

  it('사용자 정렬의 ID 누락·중복·미등록 행을 표시 상태 변경 전에 거부한다', () => {
    const custom = jest.fn<ReturnType<CustomSortingCallback>, Parameters<CustomSortingCallback>>();
    const { grid, manager, main } = create({ header: { sort: { customSorting: custom } } });
    const field = main.config().currentFields.find((field) => field.name === 'amount')!;
    for (const result of [[], [{ id: 'a' }, { id: 'a' }, { id: 'c' }], [{ id: 'a' }, { id: 'b' }, { id: 'missing' }]]) {
      custom.mockReturnValue(result);
      expect(() =>
        manager.dataSort(
          [{ name: 'amount', field, ascOrder: true, sortCell: field.$colSeq }],
          grid.getOptions().header.sort,
        )).toThrow('customSorting');
      expect(grid.getItems().map((item) => item.id)).toEqual(['a', 'b', 'c']);
    }
    expect(() => grid.addItems([{ id: 'd' }])).not.toThrow();
  });
});
