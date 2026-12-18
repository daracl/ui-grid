// 고정 컬럼 예제 데이터.
// 가로 스크롤이 생기도록 컬럼 너비를 넉넉하게 잡는다.
function getItem() {
  const fields = [
    { name: 'name', label: '이름', width: 100, align: 'center' },
    { name: 'age', label: '나이', width: 80, align: 'center' },
    { name: 'email', label: '이메일', width: 240 },
    { name: 'birth', label: '생년월일', width: 140, align: 'center' },
    { name: 'desc', label: '설명', width: 420 },
    { name: 'position', label: '직책', width: 160 },
    {
      name: 'salary',
      label: '월급',
      width: 140,
      align: 'right',
      displayFormat: {
        type: 'number',
        format: '₩ 0,0 원',
      },
    },
  ];

  return {
    items: GRID_EMPLOYEE_DATA,
    fields: fields,
  };
}

// 고정 컬럼 설정.
// fixedLeftIndex  : 왼쪽에서 고정할 컬럼 수
// fixedRightIndex : 이 번호(0부터)의 컬럼부터 끝까지 오른쪽에 고정
//
// 그리드 너비(width)
// 'auto' : 컨테이너 너비를 따라간다. 컬럼 전체 너비보다 넓으면 컬럼이 늘어나고 가로 스크롤이 없다.
// 숫자   : 그 너비로 고정한다. 컬럼 전체 너비보다 좁으면 가로 스크롤이 생긴다.
var FIXED_GRID_WIDTH = 800;

var fixedColumnExamples = [
  { id: 'autoLeftFixed', options: { width: 'auto', fixedLeftIndex: 2 } },
  { id: 'autoRightFixed', options: { width: 'auto', fixedRightIndex: 5 } },
  { id: 'autoBothFixed', options: { width: 'auto', fixedLeftIndex: 2, fixedRightIndex: 5 } },
  { id: 'fixedLeftFixed', options: { width: FIXED_GRID_WIDTH, fixedLeftIndex: 2 } },
  { id: 'fixedRightFixed', options: { width: FIXED_GRID_WIDTH, fixedRightIndex: 5 } },
  { id: 'fixedBothFixed', options: { width: FIXED_GRID_WIDTH, fixedLeftIndex: 2, fixedRightIndex: 5 } },
];
