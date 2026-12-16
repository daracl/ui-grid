// ESLint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다.
// 코드 포맷도 ESLint(@stylistic) 가 맡는다(Prettier 미사용). 값은 기존 .prettierrc 와 같게 맞췄다.
import daracl from '@daracl/lint-config/eslint';
import globals from '@daracl/lint-config/globals';

export default daracl(
  {
    vue: false,
    html: false,
    autoImport: false,
    ignores: [
      'docs/**',
      'docCss/**',
      'asset/**',
      'public/**',
      'example/**',
      '.tmp/**',
      'uitest/asset/**',
      'uitest/data/**',
    ],
    browser: ['src/**', 'uitest/**'],
    node: ['*.{js,mjs,cjs,ts,mts,cts}', 'scripts/**'],
    format: {
      quotes: 'single',
      commaDangle: 'always-multiline',
      arrowParens: true,
      quoteProps: 'as-needed',
    },
  },
  // 라이브러리 코드에 console 이 남지 않도록 경고한다(이전 .eslintrc.json 과 같음)
  {
    files: ['src/**/*.ts'],
    rules: { 'no-console': 'warn' },
  },
  // 빌드 스크립트와 테스트는 `try { ... } finally { a(); b(); }` 같은 한 줄 블록을 쓴다
  {
    files: ['scripts/**', 'test/**'],
    rules: { '@stylistic/max-statements-per-line': 'off' },
  },
  // Jest 테스트: jest.resetModules() 뒤 require() 로 모듈을 다시 불러오는 패턴을 쓴다
  {
    files: ['test/**/*.{js,ts}'],
    languageOptions: { globals: { ...globals.jest, ...globals.node, ...globals.browser } },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      // new String('') 같은 래퍼 객체를 일부러 넘겨 판별 함수를 검사한다
      'no-new-wrappers': 'off',
    },
  },
  // Playwright page.evaluate() 안에서 브라우저 코드를 실행한다
  {
    files: ['scripts/audit-browser.cjs', 'e2e/**/*.ts'],
    languageOptions: { globals: globals.browser },
  },
);
