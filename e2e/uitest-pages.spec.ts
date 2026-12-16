import { readdirSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { collectErrors } from './helpers';

// uitest/*.html 예제 페이지가 오류 없이 열리고 그리드를 그리는지 확인한다.
// 새 예제 페이지를 추가하면 자동으로 검사 대상에 들어간다.
const uitestDir = path.resolve(__dirname, '../uitest');

// 그리드를 직접 그리지 않는 페이지
const NO_GRID_PAGES = new Set(['index.html']);

const pages = readdirSync(uitestDir).filter((name) => name.endsWith('.html')).sort();

test.describe('uitest 예제 페이지', () => {
  for (const name of pages) {
    test(`${name} 이 오류 없이 열린다`, async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto(`/uitest/${name}`);

      if (!NO_GRID_PAGES.has(name)) {
        const grid = page.locator('.daracl-grid').first();
        await expect(grid).toBeVisible();
        // 헤더를 숨기는 예제도 있으므로 본문 영역으로 확인한다
        await expect(grid.locator('.dg-body').first()).toBeVisible();
      }
      // 지연 로딩되는 모듈·데이터가 내는 오류까지 기다린다
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  }
});
