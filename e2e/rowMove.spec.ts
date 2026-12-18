import type { Locator, Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { collectErrors, createGrid } from './helpers';

// 행 drag & drop(body.rowMove) 화면 테스트. 일반 그리드와 트리 그리드를 실제 마우스 드래그로 확인한다.

type Where = 'top' | 'middle' | 'bottom';

/** 행의 첫 번째 데이터 셀(드래그 핸들 컬럼 = name) */
const nameCell = (page: Page, row: number) => page.locator(`.dg-body tr[data-row="${row}"] td:not(.dg-aside)`).first();

/**
 * from 셀을 잡아 to 셀의 위쪽·가운데·아래쪽에 놓는다.
 *
 * @param page Playwright page
 * @param from 잡을 셀
 * @param to 놓을 셀
 * @param where 놓을 셀 안에서의 세로 위치
 * @param outside true 이면 그리드 오른쪽 바깥에서 놓는다
 * @returns 놓기 직전의 드래그 도우미 상태(valid / invalid)
 */
async function dragRow(page: Page, from: Locator, to: Locator, where: Where, outside = false) {
  const a = (await from.boundingBox())!;
  const b = (await to.boundingBox())!;
  const ratio = where === 'top' ? 0.1 : where === 'bottom' ? 0.9 : 0.5;
  const startX = a.x + a.width / 2;
  const startY = a.y + a.height / 2;
  const endX = outside ? b.x + 2000 : b.x + b.width / 2;
  const endY = b.y + b.height * ratio;

  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX, startY + 6, { steps: 3 });
  await page.mouse.move(endX, (startY + endY) / 2, { steps: 6 });
  await page.mouse.move(endX, endY, { steps: 6 });

  const status = await page.evaluate(() => {
    const el = document.querySelector('.dg-row-move-helper .dg-row-move-status');
    const helper = document.querySelector('.dg-row-move-helper') as HTMLElement | null;
    if (!el || !helper || helper.style.display === 'none') return 'none';
    return el.classList.contains('dg-drop-valid') ? 'valid' : 'invalid';
  });

  await page.mouse.up();
  return status;
}

/** 화면의 이름 컬럼 값(위에서 아래) */
const names = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.dg-body .dg-region[data-region="center"] tr.dg-row')]
      .map((tr) => (tr.querySelector('td:not(.dg-aside)')?.textContent ?? '').trim())
      .filter((text) => text !== ''));

/** 콜백 기록을 꺼내고 비운다 */
const takeEvents = (page: Page) => page.evaluate(() => ((window as any).ev as string[]).splice(0));

/**
 * 그리드를 만든다. 옵션에 콜백이 들어가므로 소스 문자열로 넘겨 브라우저에서 되살린다.
 * 콜백은 window.ev 에 기록한다.
 */
async function createFrom(page: Page, source: string) {
  await page.addInitScript((value) => {
    (window as any).optionSource = value;
    (window as any).ev = [];
  }, source);
  // eslint-disable-next-line no-new-func -- 테스트가 넘긴 옵션 소스만 실행한다
  await createGrid(page, () => new Function(`return ${(window as any).optionSource}`)());
}

/** 콜백을 기록하는 rowMove 옵션 소스 */
const recordCallbacks = `
  dragStart(p) { window.ev.push('start[' + p.moveItems.map((i) => i.name) + ']'); },
  drop(p) { window.ev.push('drop(' + p.position + ',' + p.dropItemIdx + ')'); },
  dragEnd(p) { window.ev.push('end(' + p.position + ',' + p.dropItemIdx + ')'); },
`;

test.describe('행 drag & drop: 일반 그리드', () => {
  const listSource = (rowMove: string, extra = '') => `({
    selectionMode: 'row',
    fields: [
      { name: 'name', label: '이름', width: 150 },
      { name: 'age', label: '나이', width: 100 },
    ],
    items: [1, 2, 3, 4, 5, 6].map((id) => ({ id, name: 'R' + id, age: 20 + id })),
    body: { rowMove: { enabled: true, dragHandle: 'name', ${rowMove} } },
    ${extra}
  })`;

  const dataNames = (page: Page) => page.evaluate(() => (window as any).grid.getAllItems().map((item: any) => item.name));

  test('행을 아래·위로 옮기면 화면과 데이터 순서가 함께 바뀐다', async ({ page }) => {
    const errors = collectErrors(page);
    await createFrom(page, listSource(recordCallbacks));

    expect(await dragRow(page, nameCell(page, 0), nameCell(page, 2), 'bottom')).toBe('valid');
    await expect.poll(() => names(page)).toEqual(['R2', 'R3', 'R1', 'R4', 'R5', 'R6']);
    expect(await dataNames(page)).toEqual(['R2', 'R3', 'R1', 'R4', 'R5', 'R6']);
    // drop 과 dragEnd 는 같은 위치 정보를 받는다
    expect(await takeEvents(page)).toEqual(['start[R1]', 'drop(after,2)', 'end(after,2)']);

    await dragRow(page, nameCell(page, 5), nameCell(page, 0), 'top');
    await expect.poll(() => names(page)).toEqual(['R6', 'R2', 'R3', 'R1', 'R4', 'R5']);
    expect(await takeEvents(page)).toEqual(['start[R6]', 'drop(before,0)', 'end(before,0)']);
    expect(errors).toEqual([]);
  });

  test('드래그 핸들 컬럼이 아닌 곳에서는 옮기지 않고, aside 핸들로는 옮긴다', async ({ page }) => {
    await createFrom(page, listSource(recordCallbacks));

    const ageCell = (row: number) => page.locator(`.dg-body tr[data-row="${row}"] td:not(.dg-aside)`).nth(1);
    expect(await dragRow(page, ageCell(0), ageCell(3), 'bottom')).toBe('none');
    expect(await names(page)).toEqual(['R1', 'R2', 'R3', 'R4', 'R5', 'R6']);
    expect(await takeEvents(page)).toEqual([]);

    const handle = page.locator('.dg-body tr[data-row="0"] td.dg-row-drag-handle');
    await dragRow(page, handle, nameCell(page, 3), 'bottom');
    await expect.poll(() => names(page)).toEqual(['R2', 'R3', 'R4', 'R1', 'R5', 'R6']);
  });

  test('draggable 이 false 를 반환한 행은 드래그되지 않는다', async ({ page }) => {
    await createFrom(page, listSource(`draggable(item) { return item.name !== 'R2'; }, ${recordCallbacks}`));

    expect(await dragRow(page, nameCell(page, 1), nameCell(page, 4), 'bottom')).toBe('none');
    expect(await names(page)).toEqual(['R1', 'R2', 'R3', 'R4', 'R5', 'R6']);
    expect(await takeEvents(page)).toEqual([]);

    // 다른 행은 옮길 수 있다
    await dragRow(page, nameCell(page, 0), nameCell(page, 4), 'bottom');
    await expect.poll(() => names(page)).toEqual(['R2', 'R3', 'R4', 'R5', 'R1', 'R6']);
  });

  test('draggable 이 false 인 행이 섞인 여러 행 선택은 드래그되지 않는다', async ({ page }) => {
    await createFrom(
      page,
      listSource(`draggable(item) { return item.name !== 'R2'; }, ${recordCallbacks}`).replace(`selectionMode: 'row'`, `selectionMode: 'multiRow'`),
    );
    const ageCell = (row: number) => page.locator(`.dg-body tr[data-row="${row}"] td:not(.dg-aside)`).nth(1);

    await ageCell(0).click();
    await ageCell(1).click({ modifiers: ['Shift'] });
    expect(await dragRow(page, nameCell(page, 0), nameCell(page, 4), 'bottom')).toBe('none');
    expect(await names(page)).toEqual(['R1', 'R2', 'R3', 'R4', 'R5', 'R6']);
    expect(await takeEvents(page)).toEqual([]);
  });

  test('취소된 드래그도 dragEnd 를 한 번 호출한다', async ({ page }) => {
    await createFrom(
      page,
      listSource(`
        dragStart(p) { window.ev.push('start[' + p.moveItems.map((i) => i.name) + ']'); return p.moveItems[0].name !== 'R6'; },
        dragOver(p) { return p.dropItemIdx !== 4; },
        drop(p) { window.ev.push('drop(' + p.position + ',' + p.dropItemIdx + ')'); return p.moveItems[0].name !== 'R3'; },
        dragEnd(p) { window.ev.push('end(' + p.position + ',' + p.dropItemIdx + ')'); },
      `),
    );
    const initial = ['R1', 'R2', 'R3', 'R4', 'R5', 'R6'];

    // dragOver 가 막은 위치에 놓는다
    expect(await dragRow(page, nameCell(page, 0), nameCell(page, 4), 'bottom')).toBe('invalid');
    expect(await names(page)).toEqual(initial);
    expect(await takeEvents(page)).toEqual(['start[R1]', 'end(after,4)']);

    // drop 이 false 를 반환한다
    expect(await dragRow(page, nameCell(page, 2), nameCell(page, 5), 'bottom')).toBe('valid');
    expect(await names(page)).toEqual(initial);
    expect(await takeEvents(page)).toEqual(['start[R3]', 'drop(after,5)', 'end(after,5)']);

    // 그리드 밖에서 놓는다
    expect(await dragRow(page, nameCell(page, 0), nameCell(page, 3), 'bottom', true)).toBe('invalid');
    expect(await names(page)).toEqual(initial);
    expect((await takeEvents(page)).filter((name) => name.startsWith('end'))).toHaveLength(1);

    // dragStart 가 false 를 반환하면 드래그가 시작되지 않으므로 dragEnd 도 없다
    expect(await dragRow(page, nameCell(page, 5), nameCell(page, 0), 'top')).toBe('none');
    expect(await takeEvents(page)).toEqual(['start[R6]']);
  });

  test('여러 행을 함께 옮기고 drop 과 dragEnd 에 같은 위치를 넘긴다', async ({ page }) => {
    await createFrom(page, listSource(recordCallbacks).replace(`selectionMode: 'row'`, `selectionMode: 'multiRow'`));
    const ageCell = (row: number) => page.locator(`.dg-body tr[data-row="${row}"] td:not(.dg-aside)`).nth(1);

    await ageCell(1).click();
    await ageCell(2).click({ modifiers: ['Shift'] });
    await dragRow(page, nameCell(page, 1), nameCell(page, 4), 'bottom');

    await expect.poll(() => names(page)).toEqual(['R1', 'R4', 'R5', 'R2', 'R3', 'R6']);
    expect(await takeEvents(page)).toEqual(['start[R2,R3]', 'drop(after,4)', 'end(after,4)']);
    expect(await page.evaluate(() => (window as any).grid.getSelectedRows().map((item: any) => item.name))).toEqual(['R2', 'R3']);
  });
});

test.describe('행 drag & drop: 트리 그리드', () => {
  // 화면 행: 0 A, 1 A1, 2 A11, 3 A12, 4 A2, 5 A3, 6 B, 7 B1, 8 B2, 9 C
  const treeSource = (rowMove: string) => `({
    selectionMode: 'row',
    tree: { expandDepth: 5 },
    fields: [
      { name: 'name', label: '이름', width: 220, renderer: { type: 'tree' } },
      { name: 'id', label: 'id', width: 100 },
    ],
    items: [
      { id: 'a', name: 'A', children: [
        { id: 'a1', name: 'A1', children: [{ id: 'a11', name: 'A11' }, { id: 'a12', name: 'A12' }] },
        { id: 'a2', name: 'A2' },
        { id: 'a3', name: 'A3' },
      ] },
      { id: 'b', name: 'B', children: [{ id: 'b1', name: 'B1' }, { id: 'b2', name: 'B2' }] },
      { id: 'c', name: 'C' },
    ],
    body: { rowMove: { enabled: true, dragHandle: 'name', ${rowMove} } },
  })`;

  const INITIAL = ['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'B1', 'B2', 'C'];

  /** 화면 행의 이름·들여쓰기·아이콘 */
  const treeRows = (page: Page) =>
    page.evaluate(() =>
      [...document.querySelectorAll('.dg-body .dg-region[data-region="center"] tr.dg-row')]
        .map((tr) => {
          const content = tr.querySelector('.dg-cell-content') as HTMLElement | null;
          if (!content || content.textContent!.trim() === '') return '';
          const folder = content.querySelector('.dg-cell-content-icon')!.classList.contains('dg-folder');
          return `${content.textContent!.trim()}:${content.style.paddingLeft}:${folder ? 'folder' : 'file'}`;
        })
        .filter((text) => text !== ''));

  const dataNames = (page: Page) => page.evaluate(() => (window as any).grid.getAllItems().map((item: any) => item.name));

  const toggleAll = (page: Page) =>
    page.evaluate(() => {
      (window as any).grid.collapseAll();
      (window as any).grid.expandAll();
    });

  test('같은 부모 안에서 옮기면 데이터에 반영되고 접었다 펴도 유지된다', async ({ page }) => {
    const errors = collectErrors(page);
    await createFrom(page, treeSource(recordCallbacks));

    expect(await dragRow(page, nameCell(page, 4), nameCell(page, 5), 'bottom')).toBe('valid');
    const moved = ['A', 'A1', 'A11', 'A12', 'A3', 'A2', 'B', 'B1', 'B2', 'C'];
    await expect.poll(() => names(page)).toEqual(moved);
    expect(await dataNames(page)).toEqual(moved);
    expect(await takeEvents(page)).toEqual(['start[A2]', 'drop(after,5)', 'end(after,5)']);

    // 옮긴 행의 들여쓰기와 아이콘이 그대로다
    expect((await treeRows(page)).slice(4, 6)).toEqual(['A3:16px:file', 'A2:16px:file']);

    await toggleAll(page);
    await expect.poll(() => names(page)).toEqual(moved);
    expect(errors).toEqual([]);
  });

  test('부모 노드는 자식과 함께 옮긴다', async ({ page }) => {
    await createFrom(page, treeSource(recordCallbacks));

    await dragRow(page, nameCell(page, 6), nameCell(page, 9), 'bottom');

    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'C', 'B', 'B1', 'B2']);
    expect((await treeRows(page)).slice(6)).toEqual(['C:0px:file', 'B:0px:folder', 'B1:16px:file', 'B2:16px:file']);
    expect(await dataNames(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'C', 'B', 'B1', 'B2']);
  });

  test('allowChangeParent 가 꺼져 있으면 다른 부모 밑으로 놓을 수 없다', async ({ page }) => {
    await createFrom(page, treeSource(recordCallbacks));

    // A2 를 B 의 자식 B1 아래에 놓는다
    expect(await dragRow(page, nameCell(page, 4), nameCell(page, 7), 'bottom')).toBe('invalid');
    expect(await names(page)).toEqual(INITIAL);
    expect(await dataNames(page)).toEqual(INITIAL);
    expect(await takeEvents(page)).toEqual(['start[A2]', 'end(after,7)']);

    // 행 가운데에 놓아도 자식으로 들어가지 않는다(앞·뒤로만 판정). B 뒤는 C 의 제자리이므로 놓을 수 없다.
    expect(await dragRow(page, nameCell(page, 9), nameCell(page, 6), 'middle')).toBe('invalid');
    expect(await names(page)).toEqual(INITIAL);
  });

  test('allowChangeParent 가 꺼져 있어도 다른 부모의 마지막 자식 아래에 놓으면 같은 단계에서 옮긴다', async ({ page }) => {
    await createFrom(page, treeSource(recordCallbacks));

    // 최상위 C 를 A 의 마지막 자식 A3 아래쪽에 놓으면 A 의 뒤(최상위)로 옮긴다
    expect(await dragRow(page, nameCell(page, 9), nameCell(page, 5), 'bottom')).toBe('valid');

    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'C', 'B', 'B1', 'B2']);
    expect((await treeRows(page))[6]).toBe('C:0px:file');
    expect(await dataNames(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'C', 'B', 'B1', 'B2']);

    // 최상위 C 를 B 의 위쪽에 놓아도 같은 단계에서 옮긴다
    await dragRow(page, nameCell(page, 6), nameCell(page, 0), 'top');
    await expect.poll(() => names(page)).toEqual(['C', 'A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'B1', 'B2']);
  });

  test('부모를 자기 자손 쪽으로는 놓을 수 없다', async ({ page }) => {
    await createFrom(page, treeSource(`allowChangeParent: true, ${recordCallbacks}`));

    expect(await dragRow(page, nameCell(page, 0), nameCell(page, 2), 'bottom')).toBe('invalid');
    expect(await dragRow(page, nameCell(page, 0), nameCell(page, 1), 'middle')).toBe('invalid');
    expect(await names(page)).toEqual(INITIAL);
    expect(await dataNames(page)).toEqual(INITIAL);
  });

  test('allowChangeParent: 다른 부모의 형제로 옮기면 부모와 들여쓰기가 바뀐다', async ({ page }) => {
    await createFrom(page, treeSource(`allowChangeParent: true, ${recordCallbacks}`));

    // 최상위 C 를 B1 아래(B 의 자식)로
    expect(await dragRow(page, nameCell(page, 9), nameCell(page, 7), 'bottom')).toBe('valid');

    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'B1', 'C', 'B2']);
    expect((await treeRows(page)).slice(6)).toEqual(['B:0px:folder', 'B1:16px:file', 'C:16px:file', 'B2:16px:file']);
    expect(await takeEvents(page)).toEqual(['start[C]', 'drop(after,7)', 'end(after,7)']);

    await toggleAll(page);
    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'B1', 'C', 'B2']);
  });

  test('allowChangeParent: 행 가운데에 놓으면 그 행의 마지막 자식이 된다', async ({ page }) => {
    await createFrom(page, treeSource(`allowChangeParent: true, ${recordCallbacks}`));

    // 자식이 있는 A1 을 리프 C 안으로
    expect(await dragRow(page, nameCell(page, 1), nameCell(page, 9), 'middle')).toBe('valid');

    await expect.poll(() => names(page)).toEqual(['A', 'A2', 'A3', 'B', 'B1', 'B2', 'C', 'A1', 'A11', 'A12']);
    expect((await treeRows(page)).slice(6)).toEqual(['C:0px:folder', 'A1:16px:folder', 'A11:32px:file', 'A12:32px:file']);
    expect(await takeEvents(page)).toEqual(['start[A1]', 'drop(inside,9)', 'end(inside,9)']);
    expect(await dataNames(page)).toEqual(['A', 'A2', 'A3', 'B', 'B1', 'B2', 'C', 'A1', 'A11', 'A12']);
  });

  test('allowChangeParent: 펼쳐진 부모의 아래쪽에 놓으면 첫 번째 자식이 된다', async ({ page }) => {
    await createFrom(page, treeSource(`allowChangeParent: true, ${recordCallbacks}`));

    // C 를 펼쳐진 B 의 아래쪽 가장자리에
    expect(await dragRow(page, nameCell(page, 9), nameCell(page, 6), 'bottom')).toBe('valid');

    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'C', 'B1', 'B2']);
    expect((await treeRows(page)).slice(6)).toEqual(['B:0px:folder', 'C:16px:file', 'B1:16px:file', 'B2:16px:file']);
  });

  test('마지막 자식을 꺼내면 부모가 리프로 바뀐다', async ({ page }) => {
    await createFrom(page, treeSource(`allowChangeParent: true, ${recordCallbacks}`));

    // B1, B2 를 차례로 최상위 C 위로 꺼낸다
    await dragRow(page, nameCell(page, 7), nameCell(page, 9), 'top');
    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'B2', 'B1', 'C']);
    await dragRow(page, nameCell(page, 7), nameCell(page, 9), 'top');

    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A11', 'A12', 'A2', 'A3', 'B', 'B1', 'B2', 'C']);
    expect((await treeRows(page)).slice(6)).toEqual(['B:0px:file', 'B1:0px:file', 'B2:0px:file', 'C:0px:file']);
  });

  test('정렬 중에는 같은 부모 안의 순서를 바꿀 수 없고 부모 변경만 된다', async ({ page }) => {
    await createFrom(page, `({
      selectionMode: 'row',
      tree: { expandDepth: 5 },
      header: { sort: { enabled: true } },
      fields: [{ name: 'name', label: '이름', width: 220, renderer: { type: 'tree' }, sort: true }],
      items: [
        { id: 'a', name: 'A', children: [{ id: 'a1', name: 'A1' }, { id: 'a2', name: 'A2' }] },
        { id: 'b', name: 'B', children: [{ id: 'b1', name: 'B1' }] },
      ],
      body: { rowMove: { enabled: true, dragHandle: 'name', allowChangeParent: true } },
    })`);

    const head = page.locator('.dg-header-cell').filter({ hasText: '이름' });
    const sortIcon = head.locator('.dg-sort-icon');
    await head.hover();
    await sortIcon.click();
    await expect(sortIcon).toHaveAttribute('data-dg-sort', 'asc');

    // 화면 행: 0 A, 1 A1, 2 A2, 3 B, 4 B1. 형제 순서는 정렬이 정하므로 A2 를 A1 앞에 놓을 수 없다
    expect(await dragRow(page, nameCell(page, 2), nameCell(page, 1), 'top')).toBe('invalid');
    await expect.poll(() => names(page)).toEqual(['A', 'A1', 'A2', 'B', 'B1']);

    // 다른 부모로는 옮길 수 있고, 옮긴 뒤 자리는 정렬 순서를 따른다
    expect(await dragRow(page, nameCell(page, 4), nameCell(page, 0), 'middle')).toBe('valid');
    await expect.poll(() => treeRows(page)).toEqual(['A:0px:folder', 'A1:16px:file', 'A2:16px:file', 'B1:16px:file', 'B:0px:file']);
  });

  test('지연 로딩: 아직 불러오지 않은 노드 안으로는 놓을 수 없고, 불러온 뒤에는 놓을 수 있다', async ({ page }) => {
    const errors = collectErrors(page);
    await createFrom(page, `({
      selectionMode: 'row',
      tree: {
        lazyLoad: (item) => Promise.resolve([{ id: item.id + '1', name: item.name + '1' }]),
      },
      fields: [{ name: 'name', label: '이름', width: 220, renderer: { type: 'tree' } }],
      items: [
        { id: 'p', name: 'P', hasChildren: true },
        { id: 'q', name: 'Q', hasChildren: true },
        { id: 'x', name: 'X' },
      ],
      body: { rowMove: { enabled: true, dragHandle: 'name', allowChangeParent: true } },
    })`);

    expect(await dragRow(page, nameCell(page, 2), nameCell(page, 0), 'middle')).toBe('invalid');
    await expect.poll(() => names(page)).toEqual(['P', 'Q', 'X']);

    // 불러오지 않은 노드끼리는 순서를 바꿀 수 있다
    expect(await dragRow(page, nameCell(page, 1), nameCell(page, 0), 'top')).toBe('valid');
    await expect.poll(() => names(page)).toEqual(['Q', 'P', 'X']);

    // Q 를 펼쳐 불러온 뒤에는 안으로 놓을 수 있다
    await page.locator('.dg-body tr[data-row="0"] .dg-cell-content-expander').click();
    await expect.poll(() => names(page)).toEqual(['Q', 'Q1', 'P', 'X']);
    expect(await dragRow(page, nameCell(page, 3), nameCell(page, 0), 'middle')).toBe('valid');
    await expect.poll(() => names(page)).toEqual(['Q', 'Q1', 'X', 'P']);

    // 옮긴 뒤에도 P 의 지연 로딩이 동작한다
    await page.locator('.dg-body tr[data-row="3"] .dg-cell-content-expander').click();
    await expect.poll(() => names(page)).toEqual(['Q', 'Q1', 'X', 'P', 'P1']);
    expect(errors).toEqual([]);
  });
});

test.describe('행 drag & drop: 자동 스크롤', () => {
  const sources = {
    list: `({
      selectionMode: 'row',
      height: 300,
      fields: [{ name: 'name', label: '이름', width: 150 }],
      items: Array.from({ length: 200 }, (_, i) => ({ id: i + 1, name: 'R' + (i + 1) })),
      body: { rowMove: { enabled: true, dragHandle: 'name' } },
    })`,
    tree: `({
      selectionMode: 'row',
      height: 300,
      tree: { expandDepth: 5 },
      fields: [{ name: 'name', label: '이름', width: 220, renderer: { type: 'tree' } }],
      items: Array.from({ length: 200 }, (_, i) => ({ id: i + 1, name: 'R' + (i + 1) })),
      body: { rowMove: { enabled: true, dragHandle: 'name' } },
    })`,
  };

  for (const [kind, source] of Object.entries(sources)) {
    test(`${kind}: 아래 가장자리에서 멈춘 채 스크롤한 뒤 놓으면 지금 보이는 위치로 옮긴다`, async ({ page }) => {
      await createFrom(page, source);

      const body = (await page.locator('.dg-body').boundingBox())!;
      const from = (await nameCell(page, 0).boundingBox())!;
      const x = from.x + from.width / 2;
      const y = from.y + from.height / 2;

      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x, y + 6, { steps: 3 });
      // 본문 바로 아래에 두면 자동 스크롤이 시작된다. 그 뒤로는 포인터를 움직이지 않는다
      await page.mouse.move(x, body.y + body.height + 12, { steps: 8 });
      await expect.poll(() => names(page).then((list) => list.includes('R30'))).toBe(true);
      await page.mouse.up();

      const all: string[] = await page.evaluate(() => (window as any).grid.getAllItems().map((item: any) => item.name));
      // 스크롤 전 위치(10번째 행 근처)가 아니라 스크롤된 화면의 아래쪽에 놓인다
      expect(all.indexOf('R1')).toBeGreaterThan(25);
      expect(await names(page)).toContain('R1');
    });
  }
});
