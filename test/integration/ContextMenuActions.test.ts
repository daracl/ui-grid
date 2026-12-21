describe('컨텍스트 메뉴 기본 동작', () => {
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
    jest.restoreAllMocks();
    document.body.innerHTML = '';
  });
  it('copies, exports child formats, respects callbacks/disabled items and recovers from export errors', async () => {
    const { DaraGrid } = require('@/DaraGrid');
    const element = document.createElement('div');
    document.body.appendChild(element);
    const callback = jest.fn();
    const custom = jest.fn();
    grid = DaraGrid.create(element, {
      title: '매출 내역',
      width: 700,
      height: 300,
      fields: [{ name: 'name' }],
      items: [{ name: '상품' }],
      contextMenu: {
        callback,
        items: [
          { key: 'copy' },
          {
            key: 'exportFile',
            exportOptions: { csv: { fileName: 'sales.csv' }, pdf: { margin: 20 } },
            children: [
              { key: 'csv', exportOptions: { csv: { bom: false } } },
              { key: 'pdf', label: 'PDF' },
              { key: 'json', label: 'JSON' },
              { key: 'xlsx', label: 'Excel' },
            ],
          },
          {
            key: 'custom',
            label: '사용자 메뉴',
            children: [
              { key: 'csv', label: '다른 CSV' },
              { key: 'copy', label: '사용자 복사', callback: custom },
            ],
          },
          { key: 'disabled', label: '비활성', disabled: true, children: [{ key: 'copy', label: '비활성 복사' }] },
        ],
      },
    });
    const copy = jest.spyOn(grid, 'copyData').mockImplementation(() => {});
    expect(document.querySelector('[data-item-key="0_copy"] .dg-contextmenu-label')?.textContent).toBe('Copy');
    expect(document.querySelector('[data-item-key="0_exportFile"] .dg-contextmenu-label')?.textContent).toBe('Export file');
    expect(document.querySelector('[data-item-key="0_exportFile_1_csv"] .dg-contextmenu-label')?.textContent).toBe('CSV');
    expect(grid.getOptions().contextMenu.items[0]).toEqual({ key: 'copy' });
    const csv = jest.spyOn(grid, 'exportCsv').mockResolvedValue(new Blob());
    const pdf = jest.spyOn(grid, 'exportPdf').mockResolvedValue(new Blob());
    jest.spyOn(grid, 'exportJson').mockRejectedValue(new Error('download failed'));
    const excel = jest.spyOn(grid, 'exportExcel').mockResolvedValue(new Blob());
    const error = jest.spyOn(console, 'error').mockImplementation(() => {});
    const click = (key: string) =>
      document.querySelector(`[data-item-key="${key}"]`)!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    click('0_copy');
    expect(copy).toHaveBeenCalledTimes(1);
    click('0_exportFile_1_csv');
    click('0_exportFile_1_csv');
    await Promise.resolve();
    await Promise.resolve();
    expect(csv).toHaveBeenCalledTimes(1);
    expect(csv).toHaveBeenCalledWith({ fileName: 'sales.csv', bom: false });
    click('0_exportFile_1_pdf');
    await Promise.resolve();
    await Promise.resolve();
    expect(pdf).toHaveBeenCalledWith({ margin: 20, fileName: '매출 내역' });
    click('0_exportFile_1_json');
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(error).toHaveBeenCalled();
    click('0_exportFile_1_xlsx');
    await Promise.resolve();
    await Promise.resolve();
    expect(excel).toHaveBeenCalledWith({ fileName: '매출 내역' });
    click('0_custom_1_csv');
    expect(callback).toHaveBeenCalledTimes(1);
    expect(csv).toHaveBeenCalledTimes(1);
    click('0_custom_1_copy');
    expect(custom).toHaveBeenCalledTimes(1);
    expect(copy).toHaveBeenCalledTimes(1);
    click('0_disabled_1_copy');
    expect(copy).toHaveBeenCalledTimes(1);
  }, 15000);

  it('disableItem 결과를 열 때마다 반영하고 checkbox 초기값·disabled 를 처리한다', () => {
    const { DaraGrid } = require('@/DaraGrid');
    const element = document.createElement('div');
    document.body.appendChild(element);
    const callback = jest.fn();
    let disableTargets: unknown[] = [];
    grid = DaraGrid.create(element, {
      width: 700,
      height: 300,
      fields: [{ name: 'name' }],
      items: [{ name: '상품' }],
      contextMenu: {
        callback,
        disableItem: () => disableTargets,
        items: [
          { key: 'run', label: '실행' },
          { key: 'opts', label: '옵션', children: [{ key: 'run', label: '하위 실행' }] },
          { key: 'on', label: '기본 체크', checkbox: true, checked: true },
          { key: 'off', label: '기본 해제', checkbox: true },
          { key: 'locked', label: '잠김', checkbox: true, checked: true, disabled: true },
        ],
      },
    });

    const li = (key: string, depth: number) =>
      document.querySelector<HTMLElement>(`li[data-menu-key="${key}"][data-menu-depth="${depth}"]`)!;
    const input = (key: string) => document.querySelector<HTMLInputElement>(`input[data-item-key="${key}"]`)!;
    const openMenu = () =>
      element.querySelector('.dg-cell')!.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true }));

    // checkbox 초기값과 정적 disabled
    expect(input('on').checked).toBe(true);
    expect(input('off').checked).toBe(false);
    expect(input('locked').checked).toBe(true);
    expect(input('locked').disabled).toBe(true);
    expect(li('locked', 0).classList.contains('disabled')).toBe(true);

    // depth 를 지정하면 해당 단계만, 문자열이면 같은 key 의 모든 단계에 적용
    disableTargets = [{ key: 'run', depth: 1 }, 'off'];
    openMenu();
    expect(li('run', 0).classList.contains('disabled')).toBe(false);
    expect(li('run', 1).classList.contains('disabled')).toBe(true);
    expect(input('off').disabled).toBe(true);

    // 비활성 항목은 클릭해도 콜백을 호출하지 않는다
    li('run', 1).dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(callback).not.toHaveBeenCalled();

    // 다음 오픈 때 이전 결과는 복원되고 정적 disabled 는 유지된다
    disableTargets = [{ key: 'run', depth: 0 }];
    openMenu();
    expect(li('run', 1).classList.contains('disabled')).toBe(false);
    expect(input('off').disabled).toBe(false);
    expect(li('run', 0).classList.contains('disabled')).toBe(true);
    expect(input('locked').disabled).toBe(true);

    // 체크 상태는 콜백의 두 번째 인자로 전달된다
    disableTargets = [];
    openMenu();
    li('run', 0).dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(callback).toHaveBeenCalledWith(expect.objectContaining({ key: 'run' }), { on: true, off: false, locked: true });
  });

  it('메뉴 템플릿의 <li> 여닫는 태그 수가 같다', () => {
    const { DaraGrid } = require('@/DaraGrid');
    const element = document.createElement('div');
    document.body.appendChild(element);
    grid = DaraGrid.create(element, {
      width: 700,
      height: 300,
      fields: [{ name: 'name' }],
      items: [{ name: '상품' }],
      contextMenu: { items: [{ key: 'a' }] },
    });
    const html = grid.gridMain.getContextMenu().template(
      [
        { key: 'a', label: 'A', hotkey: 'Ctrl+A' },
        { divider: true },
        { key: 'c', label: 'C', checkbox: true },
        { key: 'p', label: 'P', children: [{ key: 'x', label: 'X' }, { key: 'y', label: 'Y', children: [{ key: 'z' }] }] },
      ],
      'top',
      0,
    );
    expect((html.match(/<li[\s>]/g) ?? []).length).toBe(7);
    expect((html.match(/<\/li>/g) ?? []).length).toBe(7);
  });
});
