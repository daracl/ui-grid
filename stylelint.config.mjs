// Stylelint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다(SCSS).
import { bemPattern } from '@daracl/lint-config/stylelint';

// 공개 클래스라 이름을 바꿀 수 없는 예외
// - dg-sparklineBar : 렌더러 타입 이름(sparklineBar)으로 만드는 클래스
// - dg-style-       : 스타일 변형 클래스(dg-style-xxx)의 공통 접두어
const publicClassPattern = `^(?:dg-sparklineBar|dg-style-)$|${bemPattern}`;

export default {
  extends: ['@daracl/lint-config/stylelint'],
  overrides: [
    {
      files: ['**/*.scss'],
      rules: {
        'selector-class-pattern': [publicClassPattern, { message: (selector) => `클래스 "${selector}" 는 kebab-case 또는 BEM 형식이어야 합니다` }],
      },
    },
  ],
};
