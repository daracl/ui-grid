import type { SearchMode } from '@/types/Common';
import type { GridOptions } from '@/types/GridOptions';
import type { GridMain } from '@/view/GridMain';

const canvasContext = {
  font: '',
  measureText: (text: string) => ({ width: text.length * 8 }),
};

type GridInstance = InstanceType<typeof import('@/DaraGrid').DaraGrid>;

describe('FullDataSearch (search.mode: full)', () => {
  let DaraGrid: typeof import('@/DaraGrid').DaraGrid;
  let grids: GridInstance[] = [];

  beforeAll(() => {
    Object.defineProperty(globalThis, 'APP_VERSION', { configurable: true, value: 'test' });
    Object.defineProperty(globalThis, 'PointerEvent', { configurable: true, value: class extends MouseEvent {} });
    HTMLCanvasElement.prototype.getContext = jest
      .fn()
      .mockReturnValue(canvasContext) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    DaraGrid = require('@/DaraGrid').DaraGrid;
  });

  beforeEach(() => {
    grids = [];
    document.body.innerHTML = '';
  });

  afterEach(() => {
    grids.forEach((grid) => grid.destroy());
  });

  const items = () => [
    { name: 'Kim', dept: 'Dev', age: 31 },
    { name: 'Lee', dept: 'Dev', age: 25 },
    { name: 'Park', dept: 'Sales', age: 42 },
    { name: 'Kimura', dept: 'Sales', age: 28 },
    { name: 'Choi', dept: 'HR', age: 35 },
  ];

  type ColumnRow = { key: string; label: string; visible: boolean; width: number | string; fixedLeft: boolean; fixedRight: boolean };

  /** 컬럼 설정 탭의 그리드를 다루는 도우미. 필드 위치는 처음 필드 순서(c0: 이름, c1: 부서, c2: 나이)이다. */
  const columnHelpers = (main: GridMain, panel: () => HTMLElement) => {
    // 패널을 열고 컬럼 설정 탭을 선택해야 컬럼 설정 그리드가 만들어진다.
    const columnGrid = () => {
      if (panel().style.display !== 'block') main.getDataSearch().openSearch();
      (panel().querySelector('[data-tab="column"]') as HTMLElement).click();
      return DaraGrid.instance(panel().querySelector('.dg-search-full-column-grid') as HTMLElement) as GridInstance;
    };
    const columnRows = () => columnGrid().getItems() as ColumnRow[];

    return {
      columnGrid,
      columnRows,
      columnLabels: () => columnRows().map((row) => row.label),
      setColumn: (fieldIndex: number, value: { visible?: boolean; width?: number }) => {
        columnGrid().updateItems([{ key: `c${fieldIndex}`, ...value }]);
      },
      // 행 이동(drag & drop) 결과와 같게 행 순서를 바꾼다.
      moveColumn: (from: number, to: number) => {
        const rows = columnRows();
        rows.splice(to, 0, ...rows.splice(from, 1));
        columnGrid().setItems(rows);
      },
      // 왼쪽(기본) 또는 오른쪽 고정 셀을 클릭한다. 다른 행의 고정 값은 마이크로태스크에서 맞춰진다.
      clickFixed: async (rowIndex: number, side: 'left' | 'right' = 'left') => {
        const gridElement = (columnGrid() as unknown as { gridMain: GridMain }).gridMain.element().getElement();
        const row = gridElement.querySelectorAll('.dg-region[data-region="center"] .dg-body-table .dg-row')[rowIndex];
        const cells = row.querySelectorAll('.dg-cell');
        (cells[cells.length - (side === 'left' ? 2 : 1)].querySelector('.dg-choice') as HTMLElement).click();
        await Promise.resolve();
        await Promise.resolve();
      },
    };
  };

  const createGrid = (options: Partial<GridOptions> = {}) => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    const grid = DaraGrid.create(element, {
      width: 640,
      height: 320,
      search: { enabled: true, mode: 'full' },
      fields: [
        { name: 'name', label: '이름', width: 160 },
        { name: 'dept', label: '부서', width: 100 },
        { name: 'age', label: '나이', width: 100 },
      ],
      items: items(),
      ...options,
    } as unknown as GridOptions);
    grids.push(grid);

    const main = (grid as unknown as { gridMain: GridMain }).gridMain;
    const manager = main.config().dataManager;
    // 컬럼 설정을 적용하면 패널이 새로 만들어지므로 매번 다시 찾는다.
    // 패널은 그리드 바깥의 숨김 컨테이너(.dg-hidden-layers)에 만들어진다.
    const panel = () => document.querySelector(`.dg-hidden-layers > .dg-search-full[data-grid-layer-id="${main.uid()}"]`) as HTMLElement;
    const all = (selector: string) => Array.from(panel().querySelectorAll(selector)) as HTMLElement[];
    const change = (target: Element | null, text: string | boolean | undefined, type: string) => {
      if (text === undefined || !target) return;
      const input = target as HTMLInputElement;
      if (typeof text === 'boolean') input.checked = text;
      else input.value = text;
      input.dispatchEvent(new Event(type, { bubbles: true }));
    };

    return {
      grid,
      main,
      panel,
      element,
      all,
      viewNames: () => manager.getViewItems().map((viewItem) => manager.getRowItem(viewItem.id).name),
      fieldNames: () => main.config().currentFields.filter((field) => !field.$isAside).map((field) => field.name),
      click: (selector: string, index = 0) => all(selector)[index].click(),
      // field 는 필드 선택 상자의 위치(0: 이름, 1: 부서, 2: 나이)
      setCondition: (rowIndex: number, value: { logic?: string; field?: number; op?: string; text?: string }) => {
        const row = () => all('.dg-search-full-filter-row')[rowIndex];
        change(row().querySelector('.dg-search-full-logic'), value.logic, 'change');
        change(row().querySelector('.dg-search-full-field'), value.field === undefined ? undefined : String(value.field), 'change');
        change(row().querySelector('.dg-search-full-op'), value.op, 'change');
        change(row().querySelector('.dg-search-full-value'), value.text, 'input');
      },
      ...columnHelpers(main, panel),
    };
  };

  describe('검색과 필터 조건', () => {
    it('full 모드이면 FullDataSearch 패널을 만들고 simple 패널은 만들지 않는다', () => {
      const { panel, element, main, all } = createGrid();

      expect(panel()).not.toBeNull();
      expect(element.querySelector('.dg-search-simple')).toBeNull();
      expect(main.getDataSearch().constructor.name).toBe('FullDataSearch');
      expect(all('.dg-search-full-filter-row .dg-search-full-field option').map((el) => el.textContent)).toEqual(['이름', '부서', '나이']);
    });

    it('선택한 필드의 값 타입에 맞는 연산자를 보여준다', () => {
      const { all, setCondition } = createGrid();
      const operators = () => all('.dg-search-full-filter-row .dg-search-full-op option').map((el) => (el as HTMLOptionElement).value);

      expect(operators()).toEqual(['contains', 'notContains', 'equals', 'notEquals', 'startsWith', 'endsWith']);

      setCondition(0, { field: 2 });
      expect(operators()).toEqual(['=', '!=', '>', '>=', '<', '<=']);
    });

    it('여러 컬럼의 조건을 한 목록에서 함께 적용한다', () => {
      const { main, viewNames, click, setCondition, all } = createGrid();

      setCondition(0, { field: 0, op: 'startsWith', text: 'kim' });
      // 적용 전에는 그리드가 바뀌지 않는다.
      expect(viewNames()).toHaveLength(5);

      click('[data-mode="apply"]');
      expect(viewNames()).toEqual(['Kim', 'Kimura']);
      expect(main.config().searchEnabled).toBe(true);

      click('.dg-search-full-add');
      setCondition(1, { field: 2, op: '>', text: '30' });
      expect(all('.dg-search-full-filter-row')).toHaveLength(2);

      click('[data-mode="apply"]');
      expect(viewNames()).toEqual(['Kim']);
    });

    it('서로 다른 컬럼의 조건을 OR 로 묶을 수 있다', () => {
      const { viewNames, click, setCondition } = createGrid();

      setCondition(0, { field: 1, op: 'equals', text: 'hr' });
      click('.dg-search-full-add');
      setCondition(1, { logic: 'or', field: 2, op: '>', text: '40' });
      click('[data-mode="apply"]');

      expect(viewNames()).toEqual(['Park', 'Choi']);
    });

    it('전체 검색어와 필터 조건을 함께 적용하고 다음 일치 항목으로 이동한다', () => {
      const { panel, main, viewNames, click, setCondition } = createGrid();

      setCondition(0, { field: 2, op: '<', text: '40' });
      click('[data-mode="apply"]');
      expect(viewNames()).toEqual(['Kim', 'Lee', 'Kimura', 'Choi']);

      (panel().querySelector('.dg-search-text') as HTMLInputElement).value = 'ki';
      click('.dg-search-next');

      expect(viewNames()).toEqual(['Kim', 'Kimura']);
      expect(main.config().searchMatchInfo.matchCount).toBe(2);
      expect(main.config().searchMatchInfo.currentMatchIndex).toBe(1);

      click('.dg-search-next');
      expect(main.config().searchMatchInfo.currentMatchIndex).toBe(2);
      expect(panel().querySelector('.dg-search-full-count')?.textContent).toBe('2/2');
    });

    it('필터가 없으면 검색어만으로 검색하고 hideNonMatched 옵션을 따른다', () => {
      const { panel, viewNames, click } = createGrid();

      (panel().querySelector('.dg-search-text') as HTMLInputElement).value = 'ki';
      click('.dg-search-next');

      expect(viewNames()).toHaveLength(5);
      expect(panel().querySelector('.dg-search-full-count')?.textContent).toBe('1/2');
    });

    it('취소하면 적용하지 않은 조건을 버리고, 초기화하면 검색을 해제한다', () => {
      const { panel, main, viewNames, click, setCondition } = createGrid();
      const firstValue = () => (panel().querySelector('.dg-search-full-value') as HTMLInputElement).value;

      main.getDataSearch().openSearch();
      expect(panel().style.display).toBe('block');

      setCondition(0, { text: 'lee' });
      click('[data-mode="applyClose"]');
      expect(viewNames()).toEqual(['Lee']);
      expect(panel().style.display).toBe('none');

      setCondition(0, { text: 'park' });
      click('[data-mode="cancel"]');
      expect(firstValue()).toBe('lee');
      expect(viewNames()).toEqual(['Lee']);

      click('[data-mode="reset"]');
      expect(firstValue()).toBe('');
      expect(viewNames()).toHaveLength(5);
      expect(main.config().searchEnabled).toBe(false);
    });

    it('필터가 적용된 상태에서 행을 추가해도 필터를 유지한다', () => {
      const { grid, viewNames, click, setCondition } = createGrid();

      setCondition(0, { text: 'kim' });
      click('[data-mode="apply"]');

      grid.addItems([{ name: 'Kimchi', dept: 'Dev', age: 20 }, { name: 'Song', dept: 'Dev', age: 20 }]);

      expect(viewNames().sort()).toEqual(['Kim', 'Kimchi', 'Kimura']);
    });

    it('search() API 호출에도 적용된 필터를 유지하고 rowFilter 옵션을 직접 줄 수 있다', () => {
      const { grid, viewNames, click, setCondition } = createGrid();

      setCondition(0, { text: 'kim' });
      click('[data-mode="apply"]');

      expect(grid.search('ura', {} as SearchMode).count).toBe(1);
      expect(viewNames()).toEqual(['Kimura']);

      grid.search('', { rowFilter: (item: any) => (item.age > 40 ? ['age'] : null) } as SearchMode);
      expect(viewNames()).toEqual(['Park']);
    });

    it('트리 데이터에서도 필터 조건을 만족하는 노드와 상위 노드를 표시한다', () => {
      const { viewNames, click, setCondition } = createGrid({
        tree: { idField: 'id', parentIdField: 'pid', isFlatData: true, expandDepth: 5 },
        items: [
          { id: 1, pid: null, name: 'Root A', dept: 'Dev', age: 1 },
          { id: 2, pid: 1, name: 'Kim', dept: 'Dev', age: 31 },
          { id: 3, pid: 1, name: 'Lee', dept: 'Dev', age: 25 },
          { id: 4, pid: null, name: 'Root B', dept: 'HR', age: 1 },
          { id: 5, pid: 4, name: 'Choi', dept: 'HR', age: 35 },
        ],
      } as unknown as Partial<GridOptions>);

      setCondition(0, { op: 'equals', text: 'kim' });
      click('[data-mode="apply"]');

      expect(viewNames()).toEqual(['Root A', 'Kim']);
    });
  });

  describe('컬럼 설정', () => {
    // 검색 패널 안의 컬럼 설정 그리드는 빼고 본 그리드의 헤더만 찾는다.
    const mainHeader = (element: HTMLElement, selector = '.dg-header') =>
      Array.from(element.querySelectorAll<HTMLElement>(selector)).find((el) => !el.closest('.dg-search-full'));
    const headerText = (element: HTMLElement) => mainHeader(element)?.textContent ?? '';

    it('컬럼 설정 탭을 열면 필드 목록을 그리드로 보여준다', () => {
      const { element, columnRows, columnGrid } = createGrid();

      expect(document.querySelector('.dg-search-full-column-grid .daracl-grid')).toBeNull();

      expect(columnRows()).toEqual([
        expect.objectContaining({ key: 'c0', label: '이름', visible: true, fixedLeft: false, fixedRight: false }),
        expect.objectContaining({ key: 'c1', label: '부서', visible: true, fixedLeft: false, fixedRight: false }),
        expect.objectContaining({ key: 'c2', label: '나이', visible: true, fixedLeft: false, fixedRight: false }),
      ]);
      expect(document.querySelectorAll('.dg-search-full-column-grid .daracl-grid')).toHaveLength(1);
      // 패널은 그리드 요소 밖에 있다.
      expect(element.querySelector('.dg-search-full')).toBeNull();
      // 행 이동(drag & drop)과 편집을 쓸 수 있는 그리드이다.
      const options = (columnGrid() as unknown as { gridMain: GridMain }).gridMain.options();
      expect(options.body.rowMove?.enabled).toBe(true);
      expect(options.editable).toBe(true);
    });

    it('컬럼을 숨기면 화면 구조를 다시 만들고 데이터와 행 상태는 유지한다', () => {
      const { grid, element, panel, viewNames, fieldNames, click, setColumn, columnRows } = createGrid();

      grid.createItem({ name: 'Song', dept: 'Dev', age: 20 });
      const changedItems = JSON.stringify(grid.getChangedItems());

      setColumn(1, { visible: false });
      const beforePanel = panel();
      click('[data-mode="apply"]');

      expect(fieldNames()).toEqual(['name', 'age']);
      expect(headerText(element)).toContain('이름');
      expect(headerText(element)).not.toContain('부서');
      expect(viewNames()).toHaveLength(6);
      expect(JSON.stringify(grid.getChangedItems())).toBe(changedItems);
      expect(changedItems).toContain('Song');

      // 패널과 컬럼 설정 그리드는 새로 만들어지고 '적용'이면 열린 상태를 유지한다.
      expect(panel()).not.toBe(beforePanel);
      expect(document.querySelectorAll('.dg-search-full')).toHaveLength(1);
      expect(document.querySelectorAll('.dg-search-full-column-grid .daracl-grid')).toHaveLength(1);
      expect(panel().style.display).toBe('block');
      expect(columnRows()[1].visible).toBe(false);

      // 숨긴 컬럼을 다시 표시한다.
      setColumn(1, { visible: true });
      click('[data-mode="applyClose"]');
      expect(fieldNames()).toEqual(['name', 'dept', 'age']);
      expect(panel().style.display).not.toBe('block');
    });

    it('행 순서를 바꾸면 컬럼 순서를 바꾼다', () => {
      const { fieldNames, columnLabels, click, moveColumn } = createGrid();

      // 나이를 맨 위로 옮긴다.
      moveColumn(2, 0);
      expect(columnLabels()).toEqual(['나이', '이름', '부서']);

      click('[data-mode="apply"]');
      expect(fieldNames()).toEqual(['age', 'name', 'dept']);
      expect(columnLabels()).toEqual(['나이', '이름', '부서']);
    });

    it('컬럼 너비를 바꾼다', () => {
      const { main, click, setColumn } = createGrid();
      const nameWidth = main.config().allFieldMap.get('name')?.$width;

      setColumn(1, { width: 240 });
      click('[data-mode="apply"]');

      expect(main.options().fields[1].width).toBe(240);
      // 입력한 너비를 그대로 적용하고 다른 컬럼의 현재 너비는 유지한다.
      expect(main.config().allFieldMap.get('dept')?.$width).toBe(240);
      expect(main.config().allFieldMap.get('name')?.$width).toBe(nameWidth);

      // 다른 설정을 바꿔도 조절한 너비를 유지한다.
      setColumn(2, { visible: false });
      click('[data-mode="apply"]');
      expect(main.config().allFieldMap.get('dept')?.$width).toBe(240);
    });

    it('왼쪽 고정을 선택하면 그 컬럼까지 왼쪽에 고정하고, 해제하면 그 컬럼부터 해제한다', async () => {
      const { main, element, click, clickFixed, columnRows } = createGrid();
      const leftHeader = () => mainHeader(element, '.dg-header .dg-region[data-region="left"]')?.textContent ?? '';
      const fixed = () => columnRows().map((row) => row.fixedLeft);

      await clickFixed(1);
      expect(fixed()).toEqual([true, true, false]);

      click('[data-mode="apply"]');
      expect(main.options().fixedLeftIndex).toBe(2);
      expect(main.config().allFieldMap.get('name')?.$panel).toBe('left');
      expect(main.config().allFieldMap.get('dept')?.$panel).toBe('left');
      expect(main.config().allFieldMap.get('age')?.$panel).toBe('center');
      expect(leftHeader()).toContain('부서');
      expect(fixed()).toEqual([true, true, false]);

      await clickFixed(0);
      expect(fixed()).toEqual([false, false, false]);

      click('[data-mode="apply"]');
      expect(main.options().fixedLeftIndex).toBe(0);
      expect(main.config().allFieldMap.get('name')?.$panel).toBe('center');
    });

    it('오른쪽 고정을 선택하면 그 컬럼부터 오른쪽에 고정하고, 해제하면 그 컬럼까지 해제한다', async () => {
      const { main, element, click, clickFixed, columnRows } = createGrid();
      const rightHeader = () => mainHeader(element, '.dg-header .dg-region[data-region="right"]')?.textContent ?? '';
      const fixed = () => columnRows().map((row) => row.fixedRight);

      await clickFixed(1, 'right');
      expect(fixed()).toEqual([false, true, true]);

      click('[data-mode="apply"]');
      expect(main.options().fixedRightIndex).toBe(1);
      expect(main.config().allFieldMap.get('name')?.$panel).toBe('center');
      expect(main.config().allFieldMap.get('dept')?.$panel).toBe('right');
      expect(main.config().allFieldMap.get('age')?.$panel).toBe('right');
      expect(rightHeader()).toContain('부서');
      expect(fixed()).toEqual([false, true, true]);

      // 선택한 것을 다시 누르면 해제한다.
      await clickFixed(2, 'right');
      expect(fixed()).toEqual([false, false, false]);

      click('[data-mode="apply"]');
      expect(main.options().fixedRightIndex).toBe(0);
      expect(main.config().allFieldMap.get('age')?.$panel).toBe('center');

      // 초기화하면 오른쪽 고정도 처음 상태로 되돌린다.
      await clickFixed(2, 'right');
      click('[data-mode="apply"]');
      expect(main.options().fixedRightIndex).toBe(2);
      click('[data-mode="reset"]');
      expect(main.options().fixedRightIndex).toBe(0);
      expect(fixed()).toEqual([false, false, false]);
    });

    it('한 컬럼은 왼쪽·오른쪽 고정 가운데 하나만 선택할 수 있다', async () => {
      const { main, click, clickFixed, columnRows, moveColumn } = createGrid();
      const fixed = () => columnRows().map((row) => (row.fixedLeft ? 'L' : '') + (row.fixedRight ? 'R' : ''));

      await clickFixed(0);
      await clickFixed(2, 'right');
      expect(fixed()).toEqual(['L', '', 'R']);

      // 왼쪽 고정인 컬럼에서 오른쪽을 선택하면 왼쪽은 해제되고 그 컬럼부터 오른쪽 고정이 된다.
      await clickFixed(0, 'right');
      expect(fixed()).toEqual(['R', 'R', 'R']);

      // 오른쪽 고정인 컬럼에서 왼쪽을 선택하면 그 컬럼까지 왼쪽 고정으로 바뀐다.
      await clickFixed(1);
      expect(fixed()).toEqual(['L', 'L', 'R']);

      // 가운데 영역에 컬럼이 하나는 남게 오른쪽 고정을 줄여 적용한다.
      click('[data-mode="apply"]');
      expect(main.options().fixedLeftIndex).toBe(2);
      expect(main.options().fixedRightIndex).toBe(0);
      expect(fixed()).toEqual(['L', 'L', '']);

      await clickFixed(1);
      await clickFixed(2, 'right');
      click('[data-mode="apply"]');
      expect(main.options().fixedLeftIndex).toBe(1);
      expect(main.options().fixedRightIndex).toBe(2);
      expect(main.config().allFieldMap.get('name')?.$panel).toBe('left');
      expect(main.config().allFieldMap.get('dept')?.$panel).toBe('center');
      expect(main.config().allFieldMap.get('age')?.$panel).toBe('right');

      // 순서를 바꿔도 왼쪽 고정은 위쪽, 오른쪽 고정은 아래쪽 행에 남는다.
      moveColumn(2, 0);
      click('[data-mode="apply"]');
      expect(main.config().currentFields.filter((field) => !field.$isAside).map((field) => `${field.name}:${field.$panel}`)).toEqual([
        'age:left',
        'name:center',
        'dept:right',
      ]);
    });

    it('모든 컬럼을 숨기면 적용하지 않고 안내 문구를 보여준다', () => {
      const { panel, fieldNames, click, setColumn } = createGrid();

      setColumn(0, { visible: false });
      setColumn(1, { visible: false });
      setColumn(2, { visible: false });
      click('[data-mode="apply"]');

      expect(fieldNames()).toEqual(['name', 'dept', 'age']);
      expect(panel().querySelector('.dg-search-full-message')?.textContent).not.toBe('');
    });

    it('숨긴 컬럼에도 필터 조건을 걸 수 있고 컬럼 설정을 바꿔도 필터를 유지한다', () => {
      const { main, viewNames, fieldNames, click, setCondition, setColumn, moveColumn } = createGrid();

      setCondition(0, { field: 1, op: 'equals', text: 'sales' });
      setColumn(1, { visible: false });
      click('[data-mode="apply"]');

      expect(fieldNames()).toEqual(['name', 'age']);
      expect(viewNames()).toEqual(['Park', 'Kimura']);
      expect(main.config().searchEnabled).toBe(true);

      // 컬럼 설정만 바꿔도 필터는 그대로 적용된다.
      moveColumn(0, 2);
      click('[data-mode="apply"]');
      expect(fieldNames()).toEqual(['age', 'name']);
      expect(viewNames()).toEqual(['Park', 'Kimura']);
    });

    it('초기화하면 컬럼 설정과 필터를 처음 상태로 되돌린다', async () => {
      const { main, viewNames, fieldNames, click, setCondition, setColumn, moveColumn, clickFixed, columnLabels } = createGrid();

      setCondition(0, { text: 'kim' });
      setColumn(2, { visible: false, width: 300 });
      moveColumn(0, 1);
      await clickFixed(0);
      click('[data-mode="apply"]');

      expect(fieldNames()).toEqual(['dept', 'name']);
      expect(main.options().fixedLeftIndex).toBe(1);
      expect(viewNames()).toEqual(['Kim', 'Kimura']);

      click('[data-mode="reset"]');

      expect(fieldNames()).toEqual(['name', 'dept', 'age']);
      expect(columnLabels()).toEqual(['이름', '부서', '나이']);
      expect(main.options().fixedLeftIndex).toBe(0);
      expect(main.options().fixedRightIndex).toBe(0);
      expect(main.config().allFieldMap.get('age')?.width).toBe(100);
      expect(main.config().isHeaderResize).toBe(false);
      expect(viewNames()).toHaveLength(5);
      expect(main.config().searchEnabled).toBe(false);
    });

    it('취소하면 적용하지 않은 컬럼 설정을 버린다', () => {
      const { fieldNames, click, setColumn, columnRows } = createGrid();

      setColumn(0, { visible: false });
      click('[data-mode="cancel"]');

      expect(fieldNames()).toEqual(['name', 'dept', 'age']);
      expect(columnRows()[0].visible).toBe(true);
    });

    it('컬럼 설정 그리드를 조작해도 패널이 닫히지 않고, 그리드를 없애면 함께 정리한다', async () => {
      const { grid, element, panel, columnGrid, clickFixed } = createGrid();
      const childMain = (columnGrid() as unknown as { gridMain: GridMain }).gridMain;

      await clickFixed(0);
      // 하위 그리드가 레이어를 닫아도 상위 그리드의 검색 패널은 그대로 둔다.
      childMain.setGridFocusIn();
      childMain.hideLayer();
      expect(panel().style.display).toBe('block');

      const childId = childMain.uid();
      grid.destroy();
      expect(DaraGrid.instance(childId)).toBeNull();
      expect(element.querySelector('.daracl-grid')).toBeNull();
      expect(document.querySelector('.dg-search-full')).toBeNull();
    });

    it('컬럼 설정을 바꾼 뒤에도 그리드 API 와 다른 기능이 동작한다', () => {
      const { grid, element, viewNames, fieldNames, click, setColumn } = createGrid({
        aside: { lineNumber: { enabled: true }, rowCheckbox: { enabled: true } },
        header: { sort: { enabled: true } },
      } as unknown as Partial<GridOptions>);

      setColumn(0, { visible: false });
      click('[data-mode="applyClose"]');

      expect(fieldNames()).toEqual(['dept', 'age']);

      grid.addItems([{ name: 'Song', dept: 'Dev', age: 20 }]);
      expect(viewNames()).toHaveLength(6);
      expect(grid.search('sales', {} as SearchMode).count).toBe(2);
      grid.setItems(items());
      expect(grid.getItems()).toHaveLength(5);
      expect(element.querySelectorAll('.daracl-grid')).toHaveLength(1);
      expect(() => grid.destroy()).not.toThrow();
    });
  });

  describe('패널 이동', () => {
    it('그리드에 포커스가 있는 상태에서 컬럼 설정 탭을 눌러도 패널을 닫지 않는다', () => {
      const { main, panel, columnRows } = createGrid();

      main.setGridFocusIn();
      main.getDataSearch().openSearch();
      // 탭을 누르면 컬럼 설정 그리드가 만들어진다.
      expect(columnRows()).toHaveLength(3);
      expect(panel().style.display).toBe('block');
    });

    it('패널을 눌러도 그리드가 포커스를 가져가지 않고 패널을 닫지 않는다', () => {
      const { main, panel } = createGrid();

      main.setGridFocusIn();
      main.getDataSearch().openSearch();
      const input = panel().querySelector('.dg-search-text') as HTMLInputElement;
      input.focus();
      input.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true, button: 0 }));

      expect(panel().style.display).toBe('block');
      expect(document.activeElement).toBe(input);

      // 그리드와 패널 바깥을 누르면 닫는다.
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true, button: 0 }));
      expect(panel().style.display).toBe('none');
    });

    it('헤더를 끌어 패널을 옮기고 다시 열어도 위치를 유지한다', () => {
      const { main, panel } = createGrid();
      const pointer = (target: EventTarget, type: string, x: number, y: number) =>
        target.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0, clientX: x, clientY: y }));

      main.getDataSearch().openSearch();
      const left = parseFloat(panel().style.left) || 0;
      const top = parseFloat(panel().style.top) || 0;

      pointer(panel().querySelector('.dg-search-full-title') as HTMLElement, 'pointerdown', 10, 10);
      pointer(document, 'pointermove', 130, 70);
      pointer(document, 'pointerup', 130, 70);

      expect(parseFloat(panel().style.left)).toBe(left + 120);
      expect(parseFloat(panel().style.top)).toBe(top + 60);

      // 이동이 끝난 뒤에는 포인터를 움직여도 따라가지 않는다.
      pointer(document, 'pointermove', 500, 500);
      expect(parseFloat(panel().style.left)).toBe(left + 120);

      main.hideLayer(panel());
      main.getDataSearch().openSearch();
      expect(parseFloat(panel().style.left)).toBe(left + 120);
      expect(parseFloat(panel().style.top)).toBe(top + 60);
    });

    it('검색어 입력란에서는 패널을 옮기지 않는다', () => {
      const { main, panel } = createGrid();

      main.getDataSearch().openSearch();
      const left = panel().style.left;

      panel().querySelector('.dg-search-text')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }));
      document.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 200, clientY: 200 }));
      document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));

      expect(panel().style.left).toBe(left);
    });
  });
});
