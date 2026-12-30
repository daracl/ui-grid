import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { cell, COL, collectErrors, columnTexts, createGrid, headerCell } from './helpers';

test.describe('그리드 기본 동작', () => {
  test('헤더와 행을 그린다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page);

    await expect(headerCell(page, COL.name)).toHaveText('이름');
    await expect(headerCell(page, COL.dept)).toHaveText('부서');
    expect(await columnTexts(page, COL.name)).toEqual(['다', '가', '나', '라', '마']);
    expect(errors).toEqual([]);
  });

  test('정렬 아이콘을 누르면 오름차순, 다시 누르면 내림차순으로 정렬한다', async ({ page }) => {
    await createGrid(page, () => ({
      header: { sort: { enabled: true } },
      fields: [
        { name: 'name', label: '이름', width: 150, sort: true },
        { name: 'age', label: '나이', width: 100, sort: true },
      ],
    }));

    // 정렬은 헤더 셀 안의 정렬 아이콘이 처리한다
    const sortIcon = headerCell(page, COL.name).locator('.dg-sort-icon');

    // 아이콘은 헤더에 마우스를 올려야 보인다
    await headerCell(page, COL.name).hover();
    await sortIcon.click();
    await expect(sortIcon).toHaveAttribute('data-dg-sort', 'asc');
    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['가', '나', '다', '라', '마']);

    await sortIcon.click();
    await expect(sortIcon).toHaveAttribute('data-dg-sort', 'desc');
    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['마', '라', '다', '나', '가']);
  });

  test('셀을 클릭하면 선택하고 Shift+클릭으로 범위를 선택한다', async ({ page }) => {
    await createGrid(page, () => ({ selectionMode: 'multiCell' }));

    await cell(page, 1, COL.name).click();
    await expect(cell(page, 1, COL.name)).toHaveClass(/dg-selection/);
    await expect(cell(page, 0, COL.name)).not.toHaveClass(/dg-selection/);

    await cell(page, 3, COL.age).click({ modifiers: ['Shift'] });
    for (const [row, col] of [[1, COL.name], [1, COL.age], [2, COL.name], [3, COL.age]]) {
      await expect(cell(page, row, col)).toHaveClass(/dg-selection/);
    }
    await expect(cell(page, 4, COL.name)).not.toHaveClass(/dg-selection/);

    const names = await page.evaluate(() => (window as any).grid.getSelectedRows().map((row: any) => row.name));
    expect(names).toEqual(['가', '나', '라']);
  });

  test('Ctrl+클릭으로 떨어진 셀을 선택하면 그 사이 행은 선택 행에 포함하지 않는다', async ({ page }) => {
    await createGrid(page, () => ({ selectionMode: 'multiCell' }));

    await cell(page, 3, COL.name).click();
    await cell(page, 1, COL.name).click({ modifiers: ['Control'] });
    await expect(cell(page, 2, COL.name)).not.toHaveClass(/dg-selection/);

    const selected = await page.evaluate(() => {
      const grid = (window as any).grid;
      return {
        names: grid.getSelectedRows().map((row: any) => row.name),
        idNames: grid.getSelectedRowIds().map((id: any) => grid.getItemById(id)?.name),
      };
    });
    // 선택 순서와 관계없이 화면 순서로 반환한다
    expect(selected.names).toEqual(['가', '라']);
    expect(selected.idNames).toEqual(['가', '라']);
  });

  test('Ctrl+A 로 전체 선택하면 모든 행을 선택 행으로 반환한다', async ({ page }) => {
    await createGrid(page, () => ({ selectionMode: 'multiCell' }));

    await cell(page, 1, COL.name).click();
    await page.keyboard.press('Control+a');

    const result = await page.evaluate(() => {
      const grid = (window as any).grid;
      return {
        names: grid.getSelectedRows().map((row: any) => row.name),
        idCount: grid.getSelectedRowIds().length,
      };
    });
    expect(result.names).toEqual(['다', '가', '나', '라', '마']);
    expect(result.idCount).toBe(5);
  });
});

test.describe('편집', () => {
  const editable = () => ({
    editable: true,
    fields: [
      { name: 'name', label: '이름', width: 150, editRenderer: { type: 'text' } },
      { name: 'age', label: '나이', width: 100, editRenderer: { type: 'number' } },
    ],
  });

  test('더블클릭으로 편집하고 Enter 로 확정하면 변경 행으로 잡힌다', async ({ page }) => {
    await createGrid(page, editable);

    await cell(page, 0, COL.name).dblclick();
    const editor = page.locator('input.dg-edit-input');
    await expect(editor).toBeFocused();
    await expect(editor).toHaveValue('다');

    await editor.fill('수정');
    await page.keyboard.press('Enter');
    await expect(cell(page, 0, COL.name)).toHaveText('수정');

    const changed = await page.evaluate(() =>
      (window as any).grid.getChangedItems().map((row: any) => ({ id: row.id, name: row.name, status: row._$CUD })));
    expect(changed).toEqual([{ id: 1, name: '수정', status: 'U' }]);
  });

  test('Ctrl+Z 로 편집을 되돌린다', async ({ page }) => {
    await createGrid(page, editable);

    await cell(page, 0, COL.name).dblclick();
    await page.locator('input.dg-edit-input').fill('수정');
    await page.keyboard.press('Enter');
    await expect(cell(page, 0, COL.name)).toHaveText('수정');

    await page.keyboard.press('Control+Z');
    await expect(cell(page, 0, COL.name)).toHaveText('다');
  });
});

test.describe('페이징', () => {
  test('페이지 번호를 누르면 해당 페이지 행을 보여 준다', async ({ page }) => {
    await createGrid(page, () => ({
      paging: { pageSize: 2, page: 1 },
      footer: { enabled: true, height: 35, paging: { enabled: true } },
    }));

    expect(await columnTexts(page, COL.name)).toEqual(['다', '가']);
    await expect(page.locator('.dg-paging-info')).toHaveText('1 - 2 of 5');

    await page.locator('.dg-paging li.dg-page-num[data-page-no="2"]').click();
    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['나', '라']);
    await expect(page.locator('.dg-paging-info')).toHaveText('3 - 4 of 5');
    await expect(page.locator('.dg-paging li.active')).toHaveText('2');
  });
});

test.describe('컨텍스트 메뉴', () => {
  test('우클릭하면 메뉴를 열고 항목을 누르면 callback 을 호출한다', async ({ page }) => {
    await createGrid(page, () => ({
      contextMenu: {
        // copy 는 기본 동작(복사)이 따로 있어 callback 을 타지 않는다
        items: [{ key: 'refresh', label: '새로고침' }, { key: 'detail', label: '상세 보기' }],
        callback: (item: any) => {
          (window as any).contextMenuKey = item.key;
        },
      },
    }));

    await cell(page, 1, COL.name).click({ button: 'right' });
    const menu = page.locator('.dg-contextmenu');
    await expect(menu).toBeVisible();
    await expect(menu.locator('.dg-contextmenu-label')).toHaveText(['새로고침', '상세 보기']);

    await menu.locator('.dg-contextmenu-item', { hasText: '상세 보기' }).click();
    await expect.poll(() => page.evaluate(() => (window as any).contextMenuKey)).toBe('detail');
    await expect(menu).toBeHidden();
  });
});

test.describe('툴바', () => {
  test('문자열 renderer 와 버튼을 그리고 버튼 click 으로 행을 추가한다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, () => ({
      toolbar: {
        enabled: true,
        height: 40,
        items: [[{
          position: 'left',
          children: [
            // renderer 를 문자열로 줄 수 있다
            { name: 'keyword', renderer: 'search', placeholder: '검색어' },
            {
              label: '추가',
              renderer: { type: 'button' },
              click: () => (window as any).grid.addItems([{ id: 9, name: '신규', age: 1, dept: '신규' }]),
            },
          ],
        }]],
      },
    }));

    const keyword = page.locator('.dg-toolbar .dg-type-search input.dg-search-text');
    await expect(keyword).toHaveAttribute('placeholder', '검색어');
    await keyword.fill('가');
    expect(await page.evaluate(() => (window as any).grid.getToolbarValues())).toEqual({ keyword: '가' });

    await page.getByRole('button', { name: '추가' }).click();
    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['다', '가', '나', '라', '마', '신규']);
    expect(errors).toEqual([]);
  });
});

test.describe('switch renderer', () => {
  const sliderState = (page: Page, row: number, col: number) =>
    cell(page, row, col).locator('.dg-slider').evaluate((el) => ({
      checked: el.classList.contains('dg-checked'),
      readonly: el.classList.contains('dg-readonly'),
      label: (el.textContent ?? '').trim(),
      opacity: Number(getComputedStyle(el).opacity),
    }));

  test('보기용 switch 는 흐리게 그리고 편집 가능한 그리드에서도 값이 바뀌지 않는다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, () => ({
      editable: true,
      fields: [
        { name: 'name', label: '이름', width: 150 },
        { name: 'view', label: '보기', width: 120, renderer: { type: 'switch', trueValue: 'Y', falseValue: 'N', showLabel: true } },
        { name: 'edit', label: '편집', width: 120, editRenderer: { type: 'switch', trueValue: 'Y', falseValue: 'N', showLabel: true } },
      ],
      items: [
        { id: 1, name: '가', view: 'Y', edit: 'Y' },
        { id: 2, name: '나', view: 'N', edit: 'N' },
      ],
    }));

    // 보기용과 편집용은 같은 구조로 그리고, 보기용만 흐리다
    expect(await sliderState(page, 0, 2)).toEqual({ checked: true, readonly: true, label: 'Y', opacity: 0.55 });
    // 꺼진 상태는 label 이 읽히도록 덜 흐리게 그린다
    expect(await sliderState(page, 1, 2)).toEqual({ checked: false, readonly: true, label: 'N', opacity: 0.75 });
    expect(await sliderState(page, 0, 3)).toEqual({ checked: true, readonly: false, label: 'Y', opacity: 1 });

    // 보기용은 클릭·더블클릭·키 입력으로 바뀌지 않는다
    const viewSlider = cell(page, 0, 2).locator('.dg-slider');
    await viewSlider.click();
    await viewSlider.dblclick();
    await page.keyboard.press('Space');
    expect(await sliderState(page, 0, 2)).toMatchObject({ checked: true, label: 'Y' });
    expect(await page.evaluate(() => (window as any).grid.getItems().map((item: any) => item.view))).toEqual(['Y', 'N']);

    // 편집용은 클릭하면 바뀐다
    await cell(page, 0, 3).locator('.dg-slider').click();
    await expect.poll(() => sliderState(page, 0, 3)).toMatchObject({ checked: false, label: 'N' });
    expect(await page.evaluate(() => (window as any).grid.getItems().map((item: any) => item.edit))).toEqual(['N', 'N']);
    expect(errors).toEqual([]);
  });
});

test.describe('image renderer', () => {
  test('행보다 큰 이미지는 비율을 유지한 채 행 높이 안으로 줄이고 라벨을 함께 보여 준다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, () => ({
      fields: [
        { name: 'name', label: '이름', width: 150 },
        {
          name: 'pic',
          label: '이미지',
          width: 200,
          renderer: {
            type: 'image',
            // 원본이 행 높이보다 큰 이미지
            refValue: (_field: unknown, value: string) => ({ src: '/asset/flags/south_korea.png', label: value }),
          },
        },
      ],
      items: [
        { id: 1, name: '가', pic: '라벨1' },
        { id: 2, name: '나', pic: '라벨2' },
      ],
    }));

    const imageCell = cell(page, 0, 2);
    const img = imageCell.locator('img.dg-cell-content');
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalHeight > 0)).toBe(true);

    const size = await imageCell.evaluate((td) => {
      const imageElement = td.querySelector('img')!;
      const image = imageElement.getBoundingClientRect();
      const label = td.querySelector('.dg-cell-content-label')!.getBoundingClientRect();
      const box = td.getBoundingClientRect();
      return {
        inside: image.top >= box.top && image.bottom <= box.bottom,
        ratio: image.width / image.height,
        naturalRatio: imageElement.naturalWidth / imageElement.naturalHeight,
        naturalHeight: imageElement.naturalHeight,
        imageHeight: image.height,
        labelInside: label.left >= image.right && label.right <= box.right,
      };
    });
    expect(size.inside).toBe(true);
    expect(size.imageHeight).toBeGreaterThan(10);
    expect(size.imageHeight).toBeLessThan(size.naturalHeight);
    expect(size.ratio).toBeCloseTo(size.naturalRatio, 1);
    expect(size.labelInside).toBe(true);
    await expect(imageCell.locator('.dg-cell-content-label')).toHaveText('라벨1');
    expect(errors).toEqual([]);
  });
});

test.describe('트리', () => {
  test('collapseAll / expandAll 로 하위 행을 접고 편다', async ({ page }) => {
    await createGrid(page, () => ({
      tree: { expandDepth: 5 },
      fields: [
        { name: 'name', label: '이름', width: 200, renderer: { type: 'tree' } },
        { name: 'dept', label: '부서', width: 150 },
      ],
      items: [
        { id: 'a', name: '본부', dept: '-', children: [
          { id: 'a-1', name: '개발팀', dept: '개발', children: [{ id: 'a-1-1', name: '김개발', dept: '개발' }] },
          { id: 'a-2', name: '영업팀', dept: '영업' },
        ] },
        { id: 'b', name: '지사', dept: '-' },
      ],
    }));

    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['본부', '개발팀', '김개발', '영업팀', '지사']);

    await page.evaluate(() => (window as any).grid.collapseAll());
    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['본부', '지사']);

    await page.evaluate(() => (window as any).grid.expandAll());
    await expect.poll(() => columnTexts(page, COL.name)).toEqual(['본부', '개발팀', '김개발', '영업팀', '지사']);
  });
});
