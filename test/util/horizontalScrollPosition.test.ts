import { getCenterContentLeft, getScrollLeftByCenterLeft } from '@/util/gridUtils';

/** 가로 스크롤 재계산 : 콘텐츠 위치 <-> 스크롤바 위치 변환 테스트 */
describe('getScrollLeftByCenterLeft', () => {
  const cfg = (mainCenterOverWidth = 700, hTrackWidth = 500, hThumbWidth = 180) =>
    ({
      dimensions: { mainCenterOverWidth },
      scroll: { hTrackWidth, hThumbWidth },
    }) as any;

  it('다시 계산해도 콘텐츠 위치가 그대로다(재조회할 때마다 왼쪽으로 밀리지 않는다)', () => {
    const c = cfg();
    let centerLeft = 333;
    for (let i = 0; i < 20; i++) {
      centerLeft = getCenterContentLeft(c, getScrollLeftByCenterLeft(c, centerLeft));
    }
    expect(centerLeft).toBeCloseTo(333, 6);
  });

  it('맨 왼쪽 / 맨 오른쪽 / 범위를 넘는 값', () => {
    const c = cfg();
    expect(getScrollLeftByCenterLeft(c, 0)).toBe(0);
    expect(getScrollLeftByCenterLeft(c, 700)).toBe(320);
    expect(getScrollLeftByCenterLeft(c, 900)).toBe(320);
  });

  it('가로로 넘치는 폭이 없으면 0', () => {
    expect(getScrollLeftByCenterLeft(cfg(0), 100)).toBe(0);
  });
});
