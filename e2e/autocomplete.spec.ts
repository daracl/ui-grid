import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { cell, COL, collectErrors, createGrid } from './helpers';

test.describe('autocomplete 편집 렌더러', () => {
  const editor = (page: Page) => page.locator('input.dg-edit-input');
  const menu = (page: Page) => page.locator('.dg-autocomplete-menu');
  const items = (page: Page) => menu(page).locator('.dg-dropdown-item');
  const activeItem = (page: Page) => menu(page).locator('.dg-dropdown-item.dg-active');
  const deptOf = (page: Page, id: number) => page.evaluate((rowId) => (window as any).grid.getItemById(rowId).dept, id);

  const options = () => ({
    editable: true,
    selectionMode: 'multiCell',
    fields: [
      { name: 'name', label: '이름', width: 150 },
      { name: 'age', label: '나이', width: 100 },
      {
        name: 'dept',
        label: '부서',
        width: 150,
        editRenderer: { type: 'autocomplete', listItem: { list: ['개발', '개발지원', '영업', '영업기획', '인사', 'QA'] } },
      },
    ],
  });

  test('입력한 글자가 들어 있는 항목을 보여 주고 방향키와 Enter 로 고른다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, options);

    await cell(page, 0, COL.dept).dblclick();
    await expect(editor(page)).toBeFocused();
    await expect(editor(page)).toHaveValue('개발');
    // 열릴 때 현재 값으로 추천한다.
    await expect(items(page)).toHaveText(['개발', '개발지원']);

    await editor(page).fill('영');
    await expect(items(page)).toHaveText(['영업', '영업기획']);
    // 목록은 입력 상자 바로 아래에 같은 너비로 열린다.
    const [inputBox, menuBox] = [await editor(page).boundingBox(), await menu(page).boundingBox()];
    expect(Math.abs(menuBox!.x - inputBox!.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(menuBox!.width - inputBox!.width)).toBeLessThanOrEqual(1);
    expect(menuBox!.y).toBeGreaterThanOrEqual(inputBox!.y + inputBox!.height - 1);

    await page.keyboard.press('ArrowDown');
    await expect(activeItem(page)).toHaveText('영업');
    await page.keyboard.press('ArrowDown');
    await expect(activeItem(page)).toHaveText('영업기획');
    await page.keyboard.press('ArrowUp');
    await expect(activeItem(page)).toHaveText('영업');
    // 방향키는 입력값을 바꾸지 않는다.
    await expect(editor(page)).toHaveValue('영');

    await page.keyboard.press('Enter');
    await expect(menu(page)).toBeHidden();
    await expect(editor(page)).toBeHidden();
    await expect(cell(page, 0, COL.dept)).toHaveText('영업');
    expect(await deptOf(page, 1)).toBe('영업');
    expect(errors).toEqual([]);
  });

  test('항목을 클릭하면 입력 중인 글자가 아니라 고른 항목으로 확정한다', async ({ page }) => {
    await createGrid(page, options);

    await cell(page, 0, COL.dept).dblclick();
    await editor(page).fill('개');
    await items(page).filter({ hasText: '개발지원' }).click();

    await expect(menu(page)).toBeHidden();
    await expect(cell(page, 0, COL.dept)).toHaveText('개발지원');
    expect(await deptOf(page, 1)).toBe('개발지원');
  });

  test('목록에 없는 값도 입력할 수 있고, 대소문자를 가리지 않고 찾는다', async ({ page }) => {
    await createGrid(page, options);

    await cell(page, 0, COL.dept).dblclick();
    await editor(page).fill('q');
    await expect(items(page)).toHaveText(['QA']);

    await editor(page).fill('기타부서');
    await expect(menu(page)).toBeHidden();
    await page.keyboard.press('Enter');
    expect(await deptOf(page, 1)).toBe('기타부서');
  });

  test('Esc 는 값을 바꾸지 않고 편집과 목록을 닫는다', async ({ page }) => {
    await createGrid(page, options);

    await cell(page, 0, COL.dept).dblclick();
    await editor(page).fill('영');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');

    await expect(menu(page)).toBeHidden();
    await expect(editor(page)).toBeHidden();
    expect(await deptOf(page, 1)).toBe('개발');
  });

  test('셀에서 바로 글자를 입력하면 편집을 시작하고 추천 목록을 연다', async ({ page }) => {
    await createGrid(page, options);

    await cell(page, 0, COL.dept).click();
    await page.keyboard.type('q');

    await expect(editor(page)).toBeFocused();
    await expect(items(page)).toHaveText(['QA']);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(await deptOf(page, 1)).toBe('QA');
  });

  test('strict 이면 목록에 없는 값은 확정하지 않고 메시지를 보여 준다', async ({ page }) => {
    await createGrid(page, () => ({
      editable: true,
      fields: [
        { name: 'name', label: '이름', width: 150 },
        { name: 'age', label: '나이', width: 100 },
        {
          name: 'dept',
          label: '부서',
          width: 150,
          editRenderer: {
            type: 'autocomplete',
            listItem: { list: [{ value: 'D', label: '개발' }, { value: 'S', label: '영업' }] },
            autocomplete: { strict: true, minLength: 0 },
          },
        },
      ],
    }));

    await cell(page, 0, COL.dept).dblclick();
    await editor(page).fill('');
    // minLength 0 이면 빈 값에서도 전체 목록을 보여 준다.
    await expect(items(page)).toHaveText(['개발', '영업']);

    await editor(page).fill('없는부서');
    await page.keyboard.press('Enter');
    await expect(page.locator('.dg-validator-message')).toHaveText('목록에 있는 값만 입력할 수 있습니다.');
    await expect(editor(page)).toBeVisible();
    expect(await deptOf(page, 1)).toBe('개발');

    await editor(page).fill('영업');
    await page.keyboard.press('Enter');
    expect(await deptOf(page, 1)).toBe('영업');
  });

  test('목록 콜백에 입력어를 넘기고, 늦게 온 이전 결과는 버린다', async ({ page }) => {
    await createGrid(page, () => ({
      editable: true,
      fields: [
        { name: 'name', label: '이름', width: 150 },
        { name: 'age', label: '나이', width: 100 },
        {
          name: 'dept',
          label: '부서',
          width: 150,
          editRenderer: {
            type: 'autocomplete',
            autocomplete: { delay: 0 },
            listItem: {
              list: (info: { keyword: string }, callback: (list: string[]) => void) => {
                const w = window as any;
                (w.keywords ??= []).push(info.keyword);
                // 첫 글자 조회는 늦게, 그 뒤 조회는 빨리 끝난다.
                setTimeout(() => callback([`${info.keyword}-1`, `${info.keyword}-2`]), info.keyword.length === 1 ? 400 : 20);
              },
            },
          },
        },
      ],
    }));

    await cell(page, 0, COL.dept).dblclick();
    await editor(page).fill('a');
    // 결과를 기다리는 동안 입력 상자 아래 상자에 로드중 표시를 보여 준다.
    await expect(menu(page).locator('.dg-dropdown-loading')).toHaveText('로드중...');
    const [inputBox, loadingBox] = [await editor(page).boundingBox(), await menu(page).boundingBox()];
    expect(loadingBox!.y).toBeGreaterThanOrEqual(inputBox!.y + inputBox!.height - 1);
    expect(Math.abs(loadingBox!.width - inputBox!.width)).toBeLessThanOrEqual(1);

    await page.waitForFunction(() => (window as any).keywords?.includes('a'));
    await editor(page).fill('ab');
    await expect(items(page)).toHaveText(['ab-1', 'ab-2']);

    // 늦게 도착한 'a' 결과가 목록을 덮지 않는다.
    await page.waitForTimeout(600);
    await expect(items(page)).toHaveText(['ab-1', 'ab-2']);

    await items(page).first().click();
    expect(await deptOf(page, 1)).toBe('ab-1');
  });
});
