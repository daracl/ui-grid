# 작업 지시서 — 그리드 포커스 시 상위 스크롤 점프 수정

## 1. 배경

VARHub 콘솔(Element Plus `el-dialog`) 안의 그리드 셀을 클릭하면 다이얼로그가 맨 위로 스크롤된다.
다이얼로그 아래쪽에 있어 스크롤해야 보이는 그리드에서 특히 잘 드러난다(예: 사용자 동기화 설정 수정 화면의 Trigger 정보 그리드).

### 재현

1. transform 이 있는 스크롤 컨테이너(예: `el-dialog is-align-center`, `transform: matrix(1, 0, 0, 1, 0, -30)`) 안에 그리드를 둔다.
2. 컨테이너를 아래로 스크롤해 그리드를 화면에 보이게 한다.
3. 그리드 셀을 클릭한다.
4. 실제: 컨테이너가 맨 위(scrollTop 0)로 이동한다. `document.activeElement` 는 `input.dg-text-editor`.
   기대: 스크롤 위치가 그대로 유지된다.

### 원인

1. 셀 mousedown 시 `GridMain.setGridFocusIn()` 이 키 입력용 숨은 input(`.dg-text-editor`)에 `focus()` 를 호출한다(`src/view/GridMain.ts:457`).
2. 이 input 은 `position: fixed; left: -9999px; top: 0` 이다(`style/daracl.grid.scss:102`).
   조상에 `transform` / `filter` / `perspective` / `contain: paint` / `will-change: transform` 가 있으면 fixed 의 기준이 viewport 가 아니라 그 조상이 되어, input 이 **조상 컨테이너의 맨 위·맨 왼쪽**에 놓인다.
3. 옵션 없는 `focus()` 는 포커스 요소가 보이도록 가장 가까운 스크롤 컨테이너를 스크롤한다 → 컨테이너 맨 위로 점프한다.

일반 페이지(transform 조상 없음)에서는 fixed 요소라 스크롤이 일어나지 않아 지금까지 드러나지 않았다.

## 2. 작업 범위

| # | 위치 | 내용 |
|---|---|---|
| 1 | `src/view/GridMain.ts:457` (`setGridFocusIn`) | `this.gridKeyInput.focus()` → `focus({ preventScroll: true })` |
| 2 | `src/view/GridMain.ts:493` (`setGridFocusOut`, requestAnimationFrame 안) | `gridKeyInputElement.focus()` → `focus({ preventScroll: true })` |
| 3 | `src/view/main/body/event/KeydownEvent.ts:136` (Ctrl+V) | `pasteElement.focus()` → `focus({ preventScroll: true })`. 붙여넣기 영역도 `position:fixed; top:-9999px; left:-9999px` 래퍼(`GridMain.ts:1324`) 안에 있어 같은 문제가 난다 |
| 4 | `style/daracl.grid.scss:102` (`.dg-text-editor`) | 숨은 input 을 그리드 안에 두도록 변경(아래 3-2) |
| 5 | `src/view/main/body/event/KeydownEvent.ts` (keydown 처리기 끝) | 처리하지 않은 출력 가능한 키의 기본 동작 차단(아래 3-3) |

### 바꾸지 않는 곳

- 편집기 포커스: `renderer/edit/TextAbstractRenderer.ts:112`, `NumberEditRenderer.ts:57`, `TextAreaRenderer.ts:55`
  편집기는 보이는 셀 위에 뜨므로 스크롤이 문제되지 않는다.
- `util/rendererUtils.ts:85` (`bindHideOnBlur`): 드롭다운 등 레이어가 기준 셀 근처에 뜨므로 그대로 둔다.
- `view/search/SimpleDataSearch.ts:44`: 검색 입력은 보이는 툴바 안이라 그대로 둔다.

## 3. 상세 변경

### 3-1. focus 에 preventScroll (작업 #1~#3)

```ts
// 숨은 input 은 화면 밖에 있으므로, 포커스 때 상위 스크롤 컨테이너가 움직이지 않게 한다
this.gridKeyInput.focus({ preventScroll: true });
```

- 그리드의 셀 이동 스크롤은 `moveVerticalScroll` 로 직접 처리하므로 영향 없다.
- 셀 mousedown 은 이미 `e.preventDefault()`(`GridMain.ts:405`) 로 브라우저 기본 포커스를 막고 있으므로 기본 스크롤도 원래 없다.
- 지원: Chrome 64+, Firefox 68+, Safari 15+. 미지원 브라우저는 옵션을 무시하고 기존과 같이 동작한다(오류 없음).

### 3-2. 숨은 input 위치 (작업 #4)

`preventScroll` 은 `focus()` 호출의 스크롤만 막는다. input 에 글자가 들어가면 브라우저가 **커서를 보이게 스크롤**하는데, 이것은 막지 못한다. input 을 그리드 자신의 위치에 두면 이 스크롤이 일어나도 그리드는 이미 보이는 상태라 점프가 없다.

```scss
.dg-text-editor {
  // transform 조상 안에서 fixed 가 그 조상 기준이 되어 컨테이너 맨 위로 스크롤되는 것을 막기 위해 그리드 안에 둔다
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  padding: 0;
  border: 0;
  opacity: 0;
  pointer-events: none;
  z-index: -1;
}
```

확인할 것:
- `.daracl-grid`(또는 input 의 가장 가까운 positioned 조상)가 `position: relative` 인지. 아니면 기준 요소에 `position: relative` 를 준다.
- 그리드 영역 밖으로 레이아웃이 밀리거나(가로 스크롤 생김) 클릭을 가로채지 않는지.
- 붙여넣기 영역 래퍼(`GridMain.ts:1324`, 인라인 `position:fixed; top:-9999px; left:-9999px`)도 같은 방식으로 바꿀지 검토. Ctrl+V 는 붙여넣기 후 바로 `setGridFocusIn()` 으로 돌아오지만, 래퍼 위치 때문에 커서 스크롤이 날 수 있다.

### 3-3. 처리하지 않은 출력 가능한 키 차단 (작업 #5)

현재 편집 불가 필드(읽기 전용 그리드 등)에서 글자 키를 누르면 keydown 처리기가 아무것도 하지 않고 return 해, 글자가 숨은 input 에 실제로 입력되고 쌓인다.

- 처리기 끝(편집 시작 분기 뒤)에서, 아래 조건이면 `e.preventDefault()` 한다.
  - `e.key.length === 1` (출력 가능한 한 글자)
  - Ctrl / Meta / Alt 가 눌리지 않음(Ctrl+C / Ctrl+V / Ctrl+A 등 단축키는 위에서 이미 처리)
  - 편집 시작 분기(`isFieldEditable && ...`)로 가지 않은 경우
- **편집 가능한 필드의 편집 시작 경로는 건드리지 않는다.** 편집기가 열리면서 입력 글자가 편집기로 들어가는 기존 동작을 유지해야 한다.
- IME(한글) 입력: `e.isComposing` 이거나 `e.key === 'Process'` 인 경우의 동작을 수동으로 확인한다. 읽기 전용에서 조합 입력이 막혀도 문제없지만, 편집 가능한 필드의 한글 편집 시작은 그대로여야 한다.
- 3-2 를 적용하면 점프는 이미 막히므로, 이 항목은 "숨은 input 에 글자가 쌓이는 문제" 정리 목적이다.

## 4. 테스트

### 유닛(Jest, `test/integration/UserInput.test.ts` 등 기존 관례)

1. 셀 mousedown 시 `.dg-text-editor` 의 `focus` 가 `{ preventScroll: true }` 로 호출된다(`jest.spyOn(HTMLElement.prototype, 'focus')`).
2. Ctrl+V keydown 시 `.dg-paste-area` 의 `focus` 가 `{ preventScroll: true }` 로 호출된다.
3. 편집 불가 필드에서 글자 키 keydown → `defaultPrevented === true`.
4. 편집 가능한 필드에서 글자 키 keydown → 편집기가 열린다(기존 동작 회귀 없음).
5. Ctrl+C / Ctrl+A / 방향키 / Enter / Esc 동작 회귀 없음(기존 테스트 통과).

### 수동(uitest)

새 데모 `uitest/transformContainer.html` 을 추가한다(기능별 1파일 관례).

- `transform: translateY(-30px)` + `overflow-y: auto` + 높이 제한이 있는 컨테이너 안에, 위쪽 여백(예: 1200px) 아래에 그리드를 둔다.
- 확인 항목:
  - 컨테이너를 내린 뒤 셀 클릭 → 스크롤 유지
  - 셀 선택 후 글자 키 입력(읽기 전용 / 편집 가능 필드 각각) → 스크롤 유지, 편집 가능 필드는 편집 시작
  - 방향키로 행 이동 → 그리드 내부 스크롤만 움직임
  - Ctrl+C / Ctrl+V → 스크롤 유지, 붙여넣기 동작
  - 레이어(드롭다운 편집기, 컨텍스트 메뉴) 열기/닫기 후 포커스 복귀 → 스크롤 유지
- 일반 페이지(`uitest/edit.html`, `keydown.html`, `selection.html`)에서 기존 동작 회귀 없음.
- Chrome / Firefox / Edge 에서 확인(가능하면 Safari).

## 5. 완료 기준

- [ ] 작업 #1~#5 반영
- [ ] `yarn test` 전체 통과 + 위 유닛 테스트 추가
- [ ] `uitest/transformContainer.html` 추가, 수동 확인 항목 통과
- [ ] `yarn build` 로 `dist` 갱신
- [ ] `REPORT-BUGS.md` 에 결함 항목 추가(다음 번호 `DG-A14`, 기존 형식: 위치 / 원인 / 재현 / 실제·기대 / 수정 / 검증)
- [ ] VARHub 에서 확인: frontend 는 `@daracl/grid` 를 `link:F:/09.opensource/daracl/ui-grid` 로 참조하므로 빌드 후 dev 서버 재시작
  - 사용자 동기화 설정 > 수정 > 아래로 스크롤 > Trigger 정보 셀 클릭 → 스크롤 유지
  - Task Job 수정 다이얼로그 Trigger 그리드, 사용자 동기화 설정 Target 매칭 그리드도 같은 확인

## 6. 범위 밖

- `@daracl/grid-vue` 는 변경 없음(코어 동작 수정).
- 다이얼로그 쪽(VARHub CSS)에서 우회하는 방법은 쓰지 않는다. 라이브러리에서 근본 수정한다.
