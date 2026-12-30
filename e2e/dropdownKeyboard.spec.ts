import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { cell, COL, collectErrors, createGrid } from './helpers';

/** 키보드로 가리키는 목록 항목 */
const activeItem = (menu: ReturnType<Page['locator']>) => menu.locator('.dg-dropdown-item.dg-active');

test.describe('셀 dropdown 키보드 선택', () => {
  const cellMenu = (page: Page) => page.locator('.dg-dropdown-menu:not(.dg-toolbar)');
  const deptOf = (page: Page, id: number) => page.evaluate((rowId) => (window as any).grid.getItemById(rowId).dept, id);

  const dropdownOptions = () => ({
    editable: true,
    selectionMode: 'multiCell',
    fields: [
      { name: 'name', label: '이름', width: 150 },
      { name: 'age', label: '나이', width: 100 },
      {
        name: 'dept',
        label: '부서',
        width: 150,
        renderer: { type: 'dropdown' },
        editRenderer: {
          type: 'dropdown',
          listItem: {
            list: [
              { value: '개발', label: '개발' },
              { value: '영업', label: '영업', disabled: true },
              { value: '인사', label: '인사' },
              { value: '재무', label: '재무' },
            ],
          },
        },
      },
    ],
  });

  /** 첫 행의 부서 셀로 키보드로 이동한 뒤 Space 로 목록을 연다. */
  const openByKeyboard = async (page: Page) => {
    await cell(page, 0, COL.age).click();
    await page.keyboard.press('ArrowRight');
    await expect(cell(page, 0, COL.dept)).toHaveClass(/dg-selection/);
    await page.keyboard.press('Space');
    await expect(cellMenu(page)).toBeVisible();
  };

  test('방향키로 disabled 항목을 건너뛰어 이동하고 Enter 로 선택한다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, dropdownOptions);
    await openByKeyboard(page);

    const menu = cellMenu(page);
    // 열릴 때 현재 값 항목이 활성 위치다.
    await expect(activeItem(menu)).toHaveText('개발');

    await page.keyboard.press('ArrowDown');
    await expect(activeItem(menu)).toHaveText('인사');
    await expect(menu).toBeVisible();
    // 목록이 열려 있는 동안 셀 선택은 움직이지 않는다.
    await expect(cell(page, 0, COL.dept)).toHaveClass(/dg-selection/);
    await expect(cell(page, 1, COL.dept)).not.toHaveClass(/dg-selection/);

    await page.keyboard.press('End');
    await expect(activeItem(menu)).toHaveText('재무');
    await page.keyboard.press('Home');
    await expect(activeItem(menu)).toHaveText('개발');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(activeItem(menu)).toHaveText('재무');
    await page.keyboard.press('ArrowUp');
    await expect(activeItem(menu)).toHaveText('인사');

    await page.keyboard.press('Enter');
    await expect(menu).toBeHidden();
    await expect(cell(page, 0, COL.dept)).toHaveText('인사');
    expect(await deptOf(page, 1)).toBe('인사');
    // 선택 후에도 같은 셀에 머문다.
    await expect(cell(page, 0, COL.dept)).toHaveClass(/dg-selection/);

    // 닫힌 뒤 방향키는 다시 셀 이동이다.
    await page.keyboard.press('ArrowDown');
    await expect(cell(page, 1, COL.dept)).toHaveClass(/dg-selection/);
    expect(errors).toEqual([]);
  });

  test('Esc 는 값을 바꾸지 않고 목록을 닫는다', async ({ page }) => {
    await createGrid(page, dropdownOptions);
    await openByKeyboard(page);

    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');

    await expect(cellMenu(page)).toBeHidden();
    expect(await deptOf(page, 1)).toBe('개발');
  });

  test('multiple 은 Space 로 토글하고 목록을 열어 둔다', async ({ page }) => {
    await createGrid(page, () => ({
      editable: true,
      selectionMode: 'multiCell',
      fields: [
        { name: 'name', label: '이름', width: 150 },
        { name: 'age', label: '나이', width: 100 },
        {
          name: 'dept',
          label: '부서',
          width: 150,
          renderer: { type: 'dropdown' },
          editRenderer: {
            type: 'dropdown',
            listItem: { multiple: true, includeAllOption: false, list: ['개발', '영업', '인사'] },
          },
        },
      ],
    }));
    await openByKeyboard(page);

    const menu = cellMenu(page);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Space');

    await expect(menu).toBeVisible();
    await expect(activeItem(menu)).toHaveText('영업');
    expect(await deptOf(page, 1)).toBe('개발,영업');

    await page.keyboard.press('Space');
    await expect(menu).toBeVisible();
    expect(await deptOf(page, 1)).toBe('개발');
  });

  test('긴 목록은 활성 항목을 따라 스크롤한다', async ({ page }) => {
    await createGrid(page, () => ({
      editable: true,
      selectionMode: 'multiCell',
      fields: [
        { name: 'name', label: '이름', width: 150 },
        { name: 'age', label: '나이', width: 100 },
        {
          name: 'dept',
          label: '부서',
          width: 150,
          renderer: { type: 'dropdown' },
          editRenderer: {
            type: 'dropdown',
            listItem: { list: ['개발', ...Array.from({ length: 40 }, (_, i) => `부서${i + 1}`)] },
          },
        },
      ],
    }));
    await openByKeyboard(page);

    const menu = cellMenu(page);
    for (let i = 0; i < 30; i++) await page.keyboard.press('ArrowDown');

    await expect(activeItem(menu)).toHaveText('부서30');
    expect(await menu.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);

    // 활성 항목이 목록의 보이는 영역 안에 있다.
    const inside = await activeItem(menu).evaluate((item) => {
      const itemRect = item.getBoundingClientRect();
      const menuRect = item.parentElement!.getBoundingClientRect();
      return itemRect.top >= menuRect.top - 1 && itemRect.bottom <= menuRect.bottom + 1;
    });
    expect(inside).toBe(true);
  });
});

test.describe('툴바 dropdown 키보드 선택', () => {
  const toolbarMenu = (page: Page) => page.locator('.dg-dropdown-menu.dg-toolbar');
  const toolbarButton = (page: Page) => page.locator('.dg-dropdown-button');
  const statusOf = (page: Page) => page.evaluate(() => (window as any).grid.getToolbarValues().status);

  const toolbarOptions = () => ({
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
                  },
                },
              },
            ],
          },
        ],
      ],
    },
  });

  test('방향키로 이동하고 Enter 로 선택하면 닫히고 버튼으로 포커스가 돌아간다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, toolbarOptions);

    const button = toolbarButton(page);
    const menu = toolbarMenu(page);

    // 버튼에 포커스를 두고 키보드로 연다.
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(menu).toBeVisible();
    await expect(activeItem(menu)).toHaveText('Active');

    await page.keyboard.press('ArrowDown');
    await expect(activeItem(menu)).toHaveText('Closed');
    await page.keyboard.press('End');
    await expect(activeItem(menu)).toHaveText('Done');
    await page.keyboard.press('ArrowUp');
    await expect(activeItem(menu)).toHaveText('Closed');
    expect(await statusOf(page)).toBe('A');

    await page.keyboard.press('Enter');
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
    await expect(button).toHaveText('Closed');
    expect(await statusOf(page)).toBe('C');
    expect(errors).toEqual([]);
  });

  test('Space 로 선택한 뒤 목록이 다시 열리지 않는다', async ({ page }) => {
    await createGrid(page, toolbarOptions);

    const button = toolbarButton(page);
    const menu = toolbarMenu(page);

    await button.click();
    await expect(menu).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Space');

    await expect(button).toBeFocused();
    await expect(menu).toBeHidden();
    expect(await statusOf(page)).toBe('C');
  });

  test('Esc 는 값을 바꾸지 않고 닫는다', async ({ page }) => {
    await createGrid(page, toolbarOptions);

    const button = toolbarButton(page);
    const menu = toolbarMenu(page);

    await button.click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');

    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
    expect(await statusOf(page)).toBe('A');
  });
});
