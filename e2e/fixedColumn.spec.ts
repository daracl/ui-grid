import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { collectErrors, createGrid } from './helpers';

// 고정 컬럼(fixedLeftIndex / fixedRightIndex) 과 가로 스크롤 화면 테스트.
// 컬럼 전체 너비(1280px)가 그리드보다 넓어 항상 가로 스크롤이 생긴다.

type Region = 'left' | 'center' | 'right';

interface CellBox {
  /** 컬럼 번호(data-header-cell-position / data-cell-position 의 col) */
  col: string;
  text: string;
  left: number;
  right: number;
}

interface Layout {
  /** 영역별 화면 위치. 컬럼이 없는 영역은 left === right */
  regions: Record<Region, { left: number; right: number }>;
  header: Record<Region, CellBox[]>;
  /** 첫 행의 본문 셀 */
  body: Record<Region, CellBox[]>;
  thumbLeft: number;
}

/** 고정 컬럼 설정별 기대 배치 */
const FIXED_CASES = [
  {
    title: '왼쪽 고정',
    fixedLeftIndex: 2,
    fixedRightIndex: -1,
    left: ['이름', '나이'],
    center: ['이메일', '생년월일', '설명', '직책', '월급'],
    right: [] as string[],
  },
  {
    title: '오른쪽 고정',
    fixedLeftIndex: -1,
    fixedRightIndex: 5,
    left: [] as string[],
    center: ['이름', '나이', '이메일', '생년월일', '설명'],
    right: ['직책', '월급'],
  },
  {
    title: '왼쪽 + 오른쪽 고정',
    fixedLeftIndex: 2,
    fixedRightIndex: 5,
    left: ['이름', '나이'],
    center: ['이메일', '생년월일', '설명'],
    right: ['직책', '월급'],
  },
];

/** 그리드 너비 설정: auto 는 컨테이너(900px)를 따르고, 숫자는 그 너비로 고정한다 */
const WIDTH_CASES = [
  { title: 'width: \'auto\'', width: 'auto' as const, expected: 900 },
  { title: 'width: 700', width: 700, expected: 700 },
];

/** 고정 컬럼 그리드를 만든다 */
async function createFixedGrid(page: Page, width: 'auto' | number, fixedLeftIndex: number, fixedRightIndex: number) {
  // createGrid 는 옵션 함수를 문자열로 넘기므로 값은 window 에 실어 보낸다
  await page.addInitScript((value) => {
    (window as any).fixedCase = value;
  }, { width, fixedLeftIndex, fixedRightIndex });

  await createGrid(page, () => ({
    ...(window as any).fixedCase,
    fields: [
      { name: 'name', label: '이름', width: 100 },
      { name: 'age', label: '나이', width: 80 },
      { name: 'email', label: '이메일', width: 240 },
      { name: 'birth', label: '생년월일', width: 140 },
      { name: 'desc', label: '설명', width: 420 },
      { name: 'position', label: '직책', width: 160 },
      { name: 'salary', label: '월급', width: 140 },
    ],
    items: [1, 2, 3, 4, 5].map((id) => ({
      id,
      name: `이름${id}`,
      age: 20 + id,
      email: `user${id}@example.com`,
      birth: `1990-01-0${id}`,
      desc: `설명 ${id}`,
      position: `직책${id}`,
      salary: id * 1000,
    })),
  }));
}

/** 영역·헤더·본문 셀의 화면 위치를 잰다(소수 첫째 자리까지) */
function measure(page: Page): Promise<Layout> {
  return page.evaluate(() => {
    const root = document.getElementById('grid')!;
    const round = (value: number) => Math.round(value * 10) / 10;
    const box = (el: Element) => {
      const rect = el.getBoundingClientRect();
      return { left: round(rect.left), right: round(rect.right) };
    };
    const regionNames = ['left', 'center', 'right'] as const;
    const result: any = { regions: {}, header: {}, body: {} };

    for (const region of regionNames) {
      const headerRegion = root.querySelector(`.dg-header .dg-region[data-region="${region}"]`)!;
      const bodyRegion = root.querySelector(`.dg-body > .dg-region[data-region="${region}"]`)!;
      result.regions[region] = box(bodyRegion);
      // 줄 번호(aside) 컬럼은 label 이 없으므로 제외한다
      result.header[region] = [...headerRegion.querySelectorAll('.dg-header-cell')]
        .map((el) => ({
          col: el.getAttribute('data-header-cell-position') ?? '',
          text: (el.textContent ?? '').trim(),
          ...box(el),
        }))
        .filter((item) => item.text !== '');
      const firstRow = bodyRegion.querySelector('.dg-row');
      result.body[region] = firstRow
        ? [...firstRow.querySelectorAll('td:not(.dg-aside)')].map((el) => ({
            col: (el.getAttribute('data-cell-position') ?? '').split(',')[1],
            text: (el.textContent ?? '').trim(),
            ...box(el),
          }))
        : [];
    }

    result.thumbLeft = box(root.querySelector('.dg-scroll.dg-horizontal .dg-scroll-thumb')!).left;
    return result;
  });
}

/** 가로 스크롤 thumb 을 dx 만큼 끈다 */
async function dragHorizontalThumb(page: Page, dx: number) {
  const thumb = page.locator('#grid .dg-scroll.dg-horizontal .dg-scroll-thumb');
  const box = (await thumb.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;

  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx / 2, y, { steps: 5 });
  await page.mouse.move(x + dx, y, { steps: 5 });
  await page.mouse.up();
}

/** 같은 크기로 여러 번 다시 계산한다 */
function recalculate(page: Page, count = 10) {
  return page.evaluate((times) => {
    const el = document.getElementById('grid')!;
    for (let i = 0; i < times; i++) (window as any).grid.setSize(el.clientWidth, el.clientHeight);
  }, count);
}

const texts = (cells: CellBox[]) => cells.map((item) => item.text);
const positions = (cells: CellBox[]) => cells.map((item) => [item.text, item.left, item.right]);

/** 헤더 셀과 같은 컬럼의 본문 셀이 같은 위치에 있는지 확인한다 */
function expectHeaderBodyAligned(layout: Layout) {
  for (const region of ['left', 'center', 'right'] as const) {
    const headerByCol = new Map(layout.header[region].map((item) => [item.col, item]));
    for (const bodyCell of layout.body[region]) {
      const header = headerByCol.get(bodyCell.col);
      if (!header) continue;
      expect(Math.abs(bodyCell.left - header.left), `${region} ${header.text} left`).toBeLessThanOrEqual(1);
      expect(Math.abs(bodyCell.right - header.right), `${region} ${header.text} right`).toBeLessThanOrEqual(1);
    }
  }
}

for (const widthCase of WIDTH_CASES) {
  test.describe(`고정 컬럼 (${widthCase.title})`, () => {
    for (const fixedCase of FIXED_CASES) {
      test.describe(fixedCase.title, () => {
        test.beforeEach(async ({ page }) => {
          await createFixedGrid(page, widthCase.width, fixedCase.fixedLeftIndex, fixedCase.fixedRightIndex);
        });

        test('그리드 너비와 영역별 컬럼 배치', async ({ page }) => {
          const errors = collectErrors(page);
          const layout = await measure(page);

          const gridWidth = await page.locator('#grid').evaluate((el) => el.getBoundingClientRect().width);
          expect(Math.round(gridWidth)).toBe(widthCase.expected);

          expect(texts(layout.header.left)).toEqual(fixedCase.left);
          expect(texts(layout.header.center)).toEqual(fixedCase.center);
          expect(texts(layout.header.right)).toEqual(fixedCase.right);

          // 오른쪽 고정 컬럼은 그리드 안쪽 오른쪽 끝에 붙는다
          if (fixedCase.right.length > 0) {
            const gridRight = await page.locator('#grid').evaluate((el) => el.getBoundingClientRect().right);
            expect(layout.regions.right.right).toBeLessThanOrEqual(gridRight);
            expect(layout.regions.right.right).toBeGreaterThan(gridRight - 20);
          }
          expectHeaderBodyAligned(layout);
          expect(errors).toEqual([]);
        });

        test('가로 스크롤해도 고정 컬럼은 제자리에 있고 가운데 컬럼만 움직인다', async ({ page }) => {
          const before = await measure(page);

          await dragHorizontalThumb(page, 60);
          await expect.poll(async () => (await measure(page)).thumbLeft).toBeGreaterThan(before.thumbLeft);
          const after = await measure(page);

          expect(positions(after.header.left)).toEqual(positions(before.header.left));
          expect(positions(after.header.right)).toEqual(positions(before.header.right));
          expect(after.header.center[0].left).toBeLessThan(before.header.center[0].left);
          expectHeaderBodyAligned(after);
        });

        test('다시 계산해도 스크롤 위치가 밀리지 않는다', async ({ page }) => {
          const start = await measure(page);
          await dragHorizontalThumb(page, 60);
          await expect.poll(async () => (await measure(page)).thumbLeft).toBeGreaterThan(start.thumbLeft);
          const before = await measure(page);

          await recalculate(page);

          const after = await measure(page);
          expect(after.thumbLeft).toBe(before.thumbLeft);
          expect(positions(after.header.center)).toEqual(positions(before.header.center));
          expect(positions(after.header.left)).toEqual(positions(before.header.left));
          expect(positions(after.header.right)).toEqual(positions(before.header.right));
          expectHeaderBodyAligned(after);
        });

        test('오른쪽 끝까지 스크롤하면 마지막 컬럼이 다 보이고, 왼쪽 끝으로 돌아오면 처음 위치가 된다', async ({ page }) => {
          const start = await measure(page);

          await dragHorizontalThumb(page, 2000);
          await expect.poll(async () => (await measure(page)).thumbLeft).toBeGreaterThan(start.thumbLeft);
          const end = await measure(page);
          const lastCenter = end.header.center[end.header.center.length - 1];

          if (fixedCase.right.length > 0) {
            // 마지막 가운데 컬럼이 오른쪽 고정 영역에 딱 붙는다
            expect(Math.abs(lastCenter.right - end.regions.right.left)).toBeLessThanOrEqual(1);
          } else {
            // 마지막 컬럼이 그리드 안에서 끝난다(세로 스크롤바 폭 안쪽)
            const gridRight = await page.locator('#grid').evaluate((el) => el.getBoundingClientRect().right);
            expect(lastCenter.right).toBeLessThanOrEqual(gridRight);
            expect(lastCenter.right).toBeGreaterThan(gridRight - 20);
          }
          expectHeaderBodyAligned(end);

          // 끝에서 다시 계산해도 그대로다
          await recalculate(page);
          expect(positions((await measure(page)).header.center)).toEqual(positions(end.header.center));

          await dragHorizontalThumb(page, -2000);
          await expect.poll(async () => (await measure(page)).thumbLeft).toBe(start.thumbLeft);
          const back = await measure(page);
          expect(positions(back.header.center)).toEqual(positions(start.header.center));
          expect(positions(back.header.left)).toEqual(positions(start.header.left));
          expect(positions(back.header.right)).toEqual(positions(start.header.right));
        });
      });
    }
  });
}
