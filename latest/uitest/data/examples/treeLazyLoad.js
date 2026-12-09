// 트리 지연 로딩 예제 데이터: 최상위 노드, 컬럼 정의, 하위 노드를 내려주는 가상 서버

/** 가상 서버 응답 지연 시간(ms) */
const TREE_LAZY_DELAY = 800;

/** 최상위 노드. 그리드가 내부 메타데이터를 추가하므로 호출할 때마다 새 객체를 만든다. */
function getTreeLazyRootItems() {
  return [
    { id: 'dept-1', name: '영업본부', type: '본부', count: null, hasChildren: true },
    { id: 'dept-2', name: '개발본부', type: '본부', count: null, hasChildren: true },
    { id: 'dept-3', name: '신규 조직(empty)', type: '본부', count: null, hasChildren: true },
    { id: 'dept-4', name: '장애 조직(error)', type: '본부', count: null, hasChildren: true },
    {
      id: 'dept-5',
      name: '경영지원본부(미리 로드)',
      type: '본부',
      count: null,
      children: [
        { id: 'dept-5-1', name: '인사팀', type: '팀', count: null, hasChildren: true },
        { id: 'dept-5-2', name: '재무팀', type: '팀', count: null, hasChildren: true },
      ],
    },
  ];
}

function getTreeLazyFields() {
  return [
    { name: 'name', label: '조직/직원', width: 280, renderer: { type: 'tree' } },
    { name: 'type', label: '구분', width: 80, align: 'center' },
    { name: 'count', label: '인원', width: 80, renderer: { type: 'number' } },
    { name: 'id', label: 'ID', width: 160 },
  ];
}

const treeLazyFailedOnce = new Set();

/**
 * 하위 노드를 내려주는 가상 서버.
 * - 본부 → 팀 → 직원 순으로 내려준다.
 * - 이름에 "(error)"가 있으면 첫 요청은 실패하고 재요청부터 성공한다.
 * - 이름에 "(empty)"가 있으면 빈 배열을 돌려준다.
 *
 * @param {object} item 펼친 노드의 행 데이터
 * @param {AbortSignal} signal 그리드가 setItems·destroy 시 abort 한다.
 * @returns {Promise<object[]>}
 */
function fetchTreeLazyChildren(item, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (item.name.includes('(error)') && !treeLazyFailedOnce.has(item.id)) {
        treeLazyFailedOnce.add(item.id);
        reject(new Error('가상 서버 오류'));
        return;
      }
      if (item.name.includes('(empty)')) {
        resolve([]);
        return;
      }

      if (item.type === '본부') {
        resolve(
          ['1팀', '2팀', '3팀'].map((team, idx) => ({
            id: `${item.id}-${idx + 1}`,
            name: `${item.name.replace(/\(.*\)/, '').replace('본부', '')} ${team}`,
            type: '팀',
            count: null,
            hasChildren: true,
          })),
        );
        return;
      }

      const names = ['김하늘', '이도윤', '박서준', '최지우', '정민서'];
      const size = 2 + (item.id.length % 4);
      resolve(
        names.slice(0, size).map((name, idx) => ({
          id: `${item.id}-${idx + 1}`,
          name: name,
          type: '직원',
          count: 1,
        })),
      );
    }, TREE_LAZY_DELAY);

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('요청 취소', 'AbortError'));
    });
  });
}
