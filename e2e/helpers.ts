import type { Page } from '@playwright/test';

/** 테스트 공통 데이터 */
export const ITEMS = [
  { id: 1, name: '다', age: 30, dept: '개발' },
  { id: 2, name: '가', age: 41, dept: '영업' },
  { id: 3, name: '나', age: 25, dept: '개발' },
  { id: 4, name: '라', age: 37, dept: '인사' },
  { id: 5, name: '마', age: 52, dept: '영업' },
];

/** 컬럼 번호: 0 은 줄 번호(aside), 1 부터 데이터 컬럼 */
export const COL = { name: 1, age: 2, dept: 3 } as const;

/**
 * fixture 페이지를 열고 그리드를 만든다.
 * 옵션에는 함수(콜백)가 들어가므로 브라우저에서 실행할 함수로 넘긴다. 만든 그리드는 window.grid 에 둔다.
 *
 * @param page Playwright page
 * @param buildOptions 브라우저에서 실행되어 기본 옵션에 덮어쓸 옵션을 돌려주는 함수
 */
export async function createGrid(page: Page, buildOptions: () => Record<string, unknown> = () => ({})): Promise<void> {
  await page.goto('/e2e/fixture.html');
  await page.waitForFunction(() => Boolean((window as any).Daracl?.grid));
  await page.evaluate(
    ({ items, source }) => {
      const w = window as any;
      // 직렬화해 넘긴 함수 본문을 브라우저에서 되살린다(테스트 코드에서만 쓴다)
      // eslint-disable-next-line no-new-func -- 테스트가 넘긴 옵션 함수만 실행한다
      const options = new Function(`return (${source})()`)();
      w.grid = w.Daracl.grid.create(document.getElementById('grid'), {
        rowIdField: 'id',
        aside: { lineNumber: { enabled: true } },
        fields: [
          { name: 'name', label: '이름', width: 150 },
          { name: 'age', label: '나이', width: 100 },
          { name: 'dept', label: '부서', width: 150 },
        ],
        items,
        ...options,
      });
    },
    { items: ITEMS, source: buildOptions.toString() },
  );
  await page.locator('.dg-body .dg-row').first().waitFor();
}

/** 본문 셀 */
export function cell(page: Page, row: number, col: number) {
  return page.locator(`.dg-body td[data-cell-position="${row},${col}"]`);
}

/** 헤더 셀 */
export function headerCell(page: Page, col: number) {
  return page.locator(`.dg-header-cell[data-header-cell-position="${col}"]`);
}

/** 한 컬럼의 화면 표시 값(위에서 아래 순서) */
export function columnTexts(page: Page, col: number): Promise<string[]> {
  return page.evaluate(
    (c) => [...document.querySelectorAll(`.dg-body td[data-cell-position$=",${c}"]`)].map((el) => (el.textContent ?? '').trim()),
    col,
  );
}

/** 페이지 오류와 console.error 를 모은다. 테스트 끝에서 빈 배열인지 확인한다. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}
