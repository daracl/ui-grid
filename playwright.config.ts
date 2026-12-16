import { defineConfig, devices } from '@playwright/test';

// 화면(UI) 테스트 설정. vite 개발 서버를 띄워 e2e/*.spec.ts 를 실행한다.
// - 포트는 개발용(5178)과 겹치지 않게 따로 쓴다. PW_PORT 로 바꿀 수 있다.
// - 브라우저는 Playwright 가 내려받은 Chromium 을 쓴다(`pnpm exec playwright install chromium`).
//   설치된 브라우저를 쓰려면 PW_CHANNEL=msedge 또는 chrome 을 지정한다.
const port = Number(process.env.PW_PORT ?? 5179);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  // 서버를 띄운 직후에는 vite 가 소스 전체를 처음 변환하느라 첫 페이지 로딩이 30초를 넘기도 한다
  timeout: 90_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  outputDir: '.tmp/playwright',
  use: {
    baseURL,
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: process.env.PW_CHANNEL || undefined },
    },
  ],
  webServer: {
    command: `vite --port ${port} --strictPort --open false`,
    url: `${baseURL}/e2e/fixture.html`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
