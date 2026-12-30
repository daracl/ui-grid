import { expect, test } from '@playwright/test';
import { cell, collectErrors, createGrid } from './helpers';

/** 컬럼 번호: 0 은 줄 번호(aside) */
const COL = { button: 1, dropdown: 2, switch: 3, bar: 4 } as const;

/** 행 높이별 기대값: 상자 높이와 위아래 여백(최대 7px) */
const CASES = [
  { rowHeight: 22, boxHeight: 17, pad: 0 },
  { rowHeight: 26, boxHeight: 19, pad: 1.5 },
  { rowHeight: 30, boxHeight: 23, pad: 3.5 },
  { rowHeight: 37, boxHeight: 30, pad: 7 },
  { rowHeight: 50, boxHeight: 30, pad: 7 },
];

test.describe('상자형 렌더러 크기', () => {
  for (const { rowHeight, boxHeight, pad } of CASES) {
    test(`행 높이 ${rowHeight}px 이면 button·dropdown·switch·bar 높이는 ${boxHeight}px 이다`, async ({ page }) => {
      const errors = collectErrors(page);

      // 옵션 함수는 브라우저에서 실행되므로 행 높이는 페이지에 먼저 넘겨 둔다.
      await page.addInitScript((height) => {
        (window as any).testRowHeight = height;
      }, rowHeight);
      await createGrid(page, () => ({
        body: { row: { height: (window as any).testRowHeight } },
        fields: [
          { name: 'btn', label: '버튼', width: 120, renderer: { type: 'button' } },
          {
            name: 'dept',
            label: '부서',
            width: 120,
            renderer: { type: 'dropdown' },
            editRenderer: { type: 'dropdown', listItem: { list: ['개발', '영업'] } },
          },
          { name: 'use', label: '사용', width: 100, renderer: { type: 'switch', trueValue: 'Y', falseValue: 'N' } },
          { name: 'rate', label: '비율', width: 150, renderer: { type: 'bar', rule: { minimum: 0, maximum: 100 } } },
        ],
        items: [
          { id: 1, btn: '확인', dept: '개발', use: 'Y', rate: 70 },
          { id: 2, btn: '취소', dept: '영업', use: 'N', rate: 30 },
        ],
      }));

      const measure = (col: number, selector: string) =>
        cell(page, 0, col).evaluate((td, sel) => {
          const target = td.querySelector(sel) as HTMLElement;
          const box = target.getBoundingClientRect();
          const cellBox = td.getBoundingClientRect();
          const style = getComputedStyle(target);
          return {
            height: Math.round(box.height * 10) / 10,
            padTop: Number.parseFloat(style.paddingTop),
            padBottom: Number.parseFloat(style.paddingBottom),
            // 상자가 셀 밖으로 나가지 않는다.
            inside: box.top >= cellBox.top && box.bottom <= cellBox.bottom,
            // 상자가 renderer 요소(overflow: hidden)에 잘리지 않는다.
            visible: (() => {
              const renderer = td.querySelector('.dg-cell-renderer')!.getBoundingClientRect();
              return box.top >= renderer.top - 0.5 && box.bottom <= renderer.bottom + 0.5;
            })(),
            // 셀 안에서 세로 가운데에 놓인다(1px 이내).
            centerOffset: Math.abs((box.top + box.bottom) / 2 - (cellBox.top + cellBox.bottom) / 2),
          };
        }, selector);

      const button = await measure(COL.button, '.dg-button > .dg-cell-content');
      const dropdown = await measure(COL.dropdown, '.dg-dropdown .dg-cell-content');
      const slider = await measure(COL.switch, '.dg-slider');
      const bar = await measure(COL.bar, '.dg-bar-fill');

      for (const box of [button, dropdown, slider, bar]) {
        expect(box.height).toBeCloseTo(boxHeight, 0);
        expect(box.inside).toBe(true);
        expect(box.visible).toBe(true);
        expect(box.centerOffset).toBeLessThanOrEqual(1);
      }

      // 위아래 여백은 행 높이를 따라 커지고 7px 에서 멈춘다.
      for (const box of [button, dropdown]) {
        expect(box.padTop).toBeCloseTo(pad, 1);
        expect(box.padBottom).toBeCloseTo(pad, 1);
      }

      // switch 의 thumb 은 슬라이더 안에 들어 있다.
      const thumb = await cell(page, 0, COL.switch).locator('.dg-slider').evaluate((el) => {
        const style = getComputedStyle(el, '::before');
        return { width: Number.parseFloat(style.width), height: Number.parseFloat(style.height) };
      });
      expect(thumb.height).toBeLessThan(boxHeight);
      expect(thumb.height).toBeGreaterThanOrEqual(13);
      expect(thumb.width).toBeCloseTo(thumb.height + 1, 0);
      expect(errors).toEqual([]);
    });
  }
});
