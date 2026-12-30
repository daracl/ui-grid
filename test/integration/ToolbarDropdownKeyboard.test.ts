/** 툴바 dropdown 목록의 키보드 이동·선택 테스트 */
describe('툴바 dropdown 목록 키보드 선택', () => {
  let grid: any;

  beforeAll(() => {
    Object.defineProperty(globalThis, 'APP_VERSION', { configurable: true, value: 'test' });
    Object.defineProperty(globalThis, 'PointerEvent', { configurable: true, value: class extends MouseEvent {} });
    HTMLCanvasElement.prototype.getContext = jest
      .fn()
      .mockReturnValue({ font: '', measureText: (text: string) => ({ width: text.length * 8 }) }) as any;
  });

  afterEach(() => {
    grid?.destroy();
    document.body.innerHTML = '';
  });

  const create = (listItem: Record<string, unknown> = {}) => {
    const { DaraGrid } = require('@/DaraGrid');
    const element = document.createElement('div');
    document.body.appendChild(element);
    grid = DaraGrid.create(element, {
      width: 700,
      height: 300,
      fields: [{ name: 'name' }],
      items: [{ name: '상품' }],
      toolbar: {
        enabled: true,
        items: [
          [
            {
              position: 'left',
              children: [
                {
                  name: 'status',
                  width: 200,
                  defaultValue: 'A',
                  renderer: {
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
              ],
            },
          ],
        ],
      },
    });

    const button = element.querySelector('.dg-dropdown-button') as HTMLButtonElement;
    const menu = grid.gridMain.getRendererLayerElement().querySelector('.dg-dropdown-menu.dg-toolbar') as HTMLElement;
    const press = (code: string) =>
      menu.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, code }));
    const isOpen = () => menu.style.display !== 'none';
    const activeLabel = () => menu.querySelector('.dg-dropdown-item.dg-active')?.textContent ?? null;
    const value = () => grid.getToolbarValues().status;

    return { button, menu, press, isOpen, activeLabel, value };
  };

  it('방향키는 disabled 항목을 건너뛰어 이동하고 Enter 로 선택한 뒤 버튼으로 포커스를 돌려준다', () => {
    const t = create();
    t.button.click();

    expect(t.isOpen()).toBe(true);
    expect(document.activeElement).toBe(t.menu);
    // 열릴 때 현재 값 항목이 활성 위치다.
    expect(t.activeLabel()).toBe('Active');

    t.press('ArrowDown');
    expect(t.activeLabel()).toBe('Closed');
    t.press('End');
    expect(t.activeLabel()).toBe('Done');
    t.press('ArrowUp');
    expect(t.activeLabel()).toBe('Closed');
    t.press('Home');
    expect(t.activeLabel()).toBe('Active');
    t.press('ArrowDown');

    expect(t.isOpen()).toBe(true);
    expect(t.value()).toBe('A');

    t.press('Enter');
    expect(t.value()).toBe('C');
    expect(t.isOpen()).toBe(false);
    expect(document.activeElement).toBe(t.button);
  });

  it('Esc 는 값을 바꾸지 않고 목록을 닫는다', () => {
    const t = create();
    t.button.click();
    t.press('ArrowDown');
    t.press('Escape');

    expect(t.isOpen()).toBe(false);
    expect(t.value()).toBe('A');
    expect(document.activeElement).toBe(t.button);
  });

  it('multiple 은 Space 로 토글하고 목록을 열어 둔다', () => {
    const t = create({ multiple: true });
    t.button.click();
    t.press('ArrowDown');
    t.press('Space');

    expect(t.value()).toEqual(['A', 'C']);
    expect(t.isOpen()).toBe(true);
    expect(t.activeLabel()).toBe('Closed');

    t.press('Space');
    expect(t.value()).toEqual(['A']);
    expect(t.isOpen()).toBe(true);
  });
});
