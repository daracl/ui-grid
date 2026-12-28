import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { cell, collectErrors, createGrid } from './helpers';

// soft 삭제 표시 행의 모양(--dg-row-delete-*)과 클릭 화면 테스트.
// 컬럼 번호: 0 줄 번호, 1 이름(왼쪽 고정), 2 나이, 3 부서, 4 휴지통 버튼(오른쪽 고정)

const options = () => ({
  editable: true,
  selectionMode: 'multiCell',
  fixedLeftIndex: 1,
  fixedRightIndex: 3,
  fields: [
    { name: 'name', label: '이름', width: 150 },
    { name: 'age', label: '나이', width: 100 },
    { name: 'dept', label: '부서', width: 150 },
    {
      name: 'trash',
      label: '삭제',
      width: 80,
      editable: false,
      enabledOnDeleted: true,
      renderer: {
        type: 'button',
        // 휴지통을 누를 때마다 삭제 표시를 켜고 끈다.
        click: (info: any) => {
          const grid = (window as any).grid;
          const id = info.item.id;
          if (grid.getItemStatus(id) === 'D') grid.restoreItems([id]);
          else grid.removeItems([id]);
        },
      },
    },
  ],
  items: [1, 2, 3].map((id) => ({ id, name: `이름${id}`, age: 20 + id, dept: '개발', trash: 'X' })),
  body: { cellClick: () => ((window as any).cellClickCount = ((window as any).cellClickCount ?? 0) + 1) },
});

/** 한 행의 영역별 첫 칸 스타일 */
function rowStyles(page: Page, row: number) {
  return page.evaluate((r) => {
    const result: Record<string, Record<string, string>> = {};
    for (const region of ['left', 'center', 'right']) {
      const tr = document.querySelector(`.dg-body .dg-region[data-region="${region}"] .dg-row[data-row="${r}"]`)!;
      const td = tr.querySelector('td.dg-cell:not(.dg-aside)')!;
      const renderer = td.querySelector('.dg-cell-renderer')!;
      const rowStyle = getComputedStyle(tr);
      const cellStyle = getComputedStyle(td);
      const rendererStyle = getComputedStyle(renderer);
      result[region] = {
        deleted: String(tr.classList.contains('dg-status-delete')),
        opacity: rowStyle.opacity,
        pointerEvents: rowStyle.pointerEvents,
        cellImage: cellStyle.backgroundImage,
        rendererImage: rendererStyle.backgroundImage,
        decoration: rendererStyle.textDecorationLine,
        fill: rendererStyle.getPropertyValue('-webkit-text-fill-color'),
        color: rendererStyle.color,
      };
    }
    return result;
  }, row);
}

test.describe('soft 삭제 표시', () => {
  test('변수를 지정하지 않으면 반투명만 적용된다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, options);
    await page.evaluate(() => (window as any).grid.removeItems([1]));

    const styles = await rowStyles(page, 0);
    for (const region of ['left', 'center', 'right']) {
      const style = styles[region];
      expect(style.deleted).toBe('true');
      expect(style.opacity).toBe('0.5');
      expect(style.pointerEvents).toBe('none');
      // 덧칠은 투명이고 글자색·장식은 그대로다.
      expect(style.cellImage).toContain('rgba(0, 0, 0, 0)');
      expect(style.decoration).toBe('none');
      expect(style.fill).toBe(style.color);
    }
    expect(errors).toEqual([]);
  });

  test('고정 열과 선택 상태에서도 삭제 배경·글자색·취소선이 세 영역에 보인다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, options);
    await page.evaluate(() => {
      const style = (document.querySelector('.daracl-grid') as HTMLElement).style;
      style.setProperty('--dg-row-delete-bg', 'rgb(255, 200, 200)');
      style.setProperty('--dg-row-delete-color', 'rgb(200, 0, 0)');
      style.setProperty('--dg-row-delete-decoration', 'line-through');
      style.setProperty('--dg-row-delete-opacity', '1');
      const grid = (window as any).grid;
      grid.removeItems([1]);
      grid.selectRowById(1, { fieldName: 'age' });
    });
    await expect(cell(page, 0, 2)).toHaveClass(/dg-selection/);

    const styles = await rowStyles(page, 0);
    for (const region of ['left', 'center', 'right']) {
      const style = styles[region];
      expect(style.opacity).toBe('1');
      // 선택·hover 배경색 위에 덧칠되는 background-image 로 그린다.
      expect(style.cellImage).toContain('rgb(255, 200, 200)');
      expect(style.rendererImage).toContain('rgb(255, 200, 200)');
      expect(style.decoration).toBe('line-through');
      expect(style.fill).toBe('rgb(200, 0, 0)');
    }

    // 삭제 표시가 아닌 행에는 적용되지 않는다.
    const normal = (await rowStyles(page, 1)).center;
    expect(normal.cellImage).toBe('none');
    expect(normal.decoration).toBe('none');
    expect(errors).toEqual([]);
  });

  test('삭제 표시 행은 지정한 버튼 칸만 눌리고, 다시 누르면 그 행만 풀린다', async ({ page }) => {
    const errors = collectErrors(page);
    await createGrid(page, options);
    const status = () => page.evaluate(() => [1, 2, 3].map((id) => (window as any).grid.getItemStatus(id)).join(''));
    const trash = (row: number) => cell(page, row, 4).locator('.dg-cell-content');

    await trash(0).click();
    await trash(1).click();
    expect(await status()).toBe('DDR');

    // 일반 칸 : 클릭도 더블 클릭 편집도 막힌다.
    const before = await page.evaluate(() => (window as any).cellClickCount ?? 0);
    const box = (await cell(page, 0, 2).boundingBox())!;
    await page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(100);
    expect(await page.evaluate(() => (window as any).cellClickCount ?? 0)).toBe(before);
    await expect(page.locator('input.dg-edit-input')).toHaveCount(0);

    // 휴지통을 다시 누르면 그 행만 풀린다.
    await trash(0).click();
    expect(await status()).toBe('RDR');
    await expect(page.locator('.dg-body .dg-region[data-region="center"] .dg-row[data-row="0"]')).not.toHaveClass(/dg-status-delete/);

    // 키보드로 삭제 표시 행에 가서 입력해도 편집에 들어가지 않는다.
    await cell(page, 0, 2).click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.type('9');
    await expect(page.locator('input.dg-edit-input')).toHaveCount(0);
    expect(await page.evaluate(() => (window as any).grid.getItemById(2).age)).toBe(22);
    expect(errors).toEqual([]);
  });
});
