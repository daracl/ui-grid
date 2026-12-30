import type { GridOptions } from '@/types/GridOptions';

/** autocomplete 편집 렌더러의 추천 목록·선택·검증 테스트 */
describe('autocomplete 편집 렌더러', () => {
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
    jest.useRealTimers();
  });

  const create = (editRenderer: Record<string, unknown> = {}) => {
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
          name: 'dept',
          width: 160,
          editRenderer: {
            type: 'autocomplete',
            listItem: { list: ['개발', '개발지원', '영업', 'QA'] },
            ...editRenderer,
          },
        },
      ],
      items: [1, 2].map((id) => ({ id, dept: '개발' })),
    } as unknown as GridOptions);
    grids.push(grid);

    const main = (grid as unknown as { gridMain: any }).gridMain;
    const cfg = main.config();
    const col = cfg.currentFields.findIndex((item: { name: string }) => item.name === 'dept');
    const cell = () => element.querySelector(`.dg-body [data-cell-position="0,${col}"]`) as HTMLElement;
    const input = () => document.querySelector('input.dg-edit-input') as HTMLInputElement;
    // 셀을 선택한 뒤 Space 로 현재 값을 유지한 채 편집기를 연다.
    const edit = () => {
      cell().dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }));
      (element.querySelector('.dg-text-editor') as HTMLElement).dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, cancelable: true, code: 'Space' }),
      );
    };
    const type = (value: string) => {
      input().value = value;
      input().dispatchEvent(new Event('input', { bubbles: true }));
    };
    const press = (code: string) =>
      input().dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, code, key: code }));
    // 목록은 그리드 영역에 잘리지 않게 그리드 바깥의 숨김 컨테이너에 만든다.
    const menu = () => document.querySelector('.dg-hidden-layers > .dg-autocomplete-menu') as HTMLElement | null;
    const isOpen = () => !!menu() && menu()!.style.display !== 'none';
    const labels = () =>
      isOpen() ? Array.from(menu()!.querySelectorAll('.dg-dropdown-item')).map((item) => item.textContent) : [];
    const activeLabel = () => menu()?.querySelector('.dg-dropdown-item.dg-active')?.textContent ?? null;
    const dept = () => cfg.dataManager.getRowItem(1).dept;

    return { grid, element, edit, input, type, press, menu, isOpen, labels, activeLabel, dept };
  };

  it('목록은 그리드 바깥에 만들고, 바깥을 누르면 닫히며 그리드를 없애면 함께 지운다', () => {
    const t = create();
    t.edit();

    expect(t.isOpen()).toBe(true);
    expect(t.element.contains(t.menu())).toBe(false);

    // 목록을 눌러도 그리드 포커스와 목록이 유지된다.
    t.menu()!.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    expect(t.isOpen()).toBe(true);

    document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    expect(t.isOpen()).toBe(false);

    t.grid.destroy();
    expect(t.menu()).toBeNull();
  });

  it('입력한 글자가 들어 있는 항목만 보여 주고 방향키와 Enter 로 고른다', () => {
    const t = create();
    t.edit();

    expect(t.labels()).toEqual(['개발', '개발지원']);
    // 입력값과 같은 항목은 dropdown 의 선택 항목처럼 표시한다.
    expect(t.menu()!.querySelector('.dg-dropdown-item.dg-selected')?.textContent).toBe('개발');

    t.type('q');
    expect(t.labels()).toEqual(['QA']);

    t.type('개');
    t.press('ArrowDown');
    t.press('ArrowDown');
    expect(t.activeLabel()).toBe('개발지원');
    expect(t.input().value).toBe('개');

    t.press('Enter');
    expect(t.dept()).toBe('개발지원');
    expect(t.isOpen()).toBe(false);
  });

  it('목록에 없는 값도 그대로 저장하고, minLength 보다 짧으면 목록을 닫는다', () => {
    const t = create();
    t.edit();

    t.type('');
    expect(t.isOpen()).toBe(false);

    t.type('기타');
    expect(t.isOpen()).toBe(false);
    t.press('Enter');
    expect(t.dept()).toBe('기타');
  });

  it('항목을 클릭하면 그 항목으로 확정한다', () => {
    const t = create({ autocomplete: { maxItems: 1, minLength: 0 } });
    t.edit();
    t.type('');

    // maxItems 만큼만 보여 준다.
    expect(t.labels()).toEqual(['개발']);

    t.type('영');
    (t.menu()!.querySelector('.dg-dropdown-item') as HTMLElement).click();
    expect(t.dept()).toBe('영업');
  });

  it('strict 이면 목록에 없는 값을 저장하지 않는다', () => {
    const t = create({ autocomplete: { strict: true } });
    t.edit();
    t.type('없는부서');
    t.press('Enter');

    expect(t.dept()).toBe('개발');

    t.type('영업');
    t.press('Enter');
    expect(t.dept()).toBe('영업');
  });

  it('목록 콜백은 delay 뒤에 마지막 입력어로 한 번만 부른다', () => {
    jest.useFakeTimers();
    const list = jest.fn((info: { keyword: string }, callback: (items: string[]) => void) =>
      callback([`${info.keyword}-1`, `${info.keyword}-2`]));
    const t = create({ listItem: { list }, autocomplete: { delay: 100 } });
    t.edit();
    list.mockClear();
    jest.clearAllTimers();

    t.type('a');
    t.type('ab');
    expect(list).not.toHaveBeenCalled();
    // 결과를 기다리는 동안 목록 상자에 로드중 표시를 보여 준다.
    expect(t.isOpen()).toBe(true);
    expect(t.menu()!.querySelector('.dg-dropdown-loading')?.textContent).toBe('로드중...');

    jest.advanceTimersByTime(100);
    expect(t.menu()!.querySelector('.dg-dropdown-loading')).toBeNull();
    expect(list).toHaveBeenCalledTimes(1);
    expect(list.mock.calls[0][0].keyword).toBe('ab');
    expect(t.labels()).toEqual(['ab-1', 'ab-2']);

    // 한글 조합 중 방향키: 항목을 옮기고, 조합이 끝나며 오는 같은 값의 input 으로는 다시 조회하지 않는다.
    t.input().dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, cancelable: true, code: 'ArrowDown', key: 'Process', isComposing: true }),
    );
    t.type('ab');
    jest.advanceTimersByTime(100);
    expect(list).toHaveBeenCalledTimes(1);
    expect(t.labels()).toEqual(['ab-1', 'ab-2']);
    expect(t.activeLabel()).toBe('ab-1');

    t.press('Enter');
    expect(t.dept()).toBe('ab-1');
  });
});
