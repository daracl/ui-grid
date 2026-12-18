// 트리 행 이동 예제 데이터.
// 두 그리드가 같은 행 객체를 함께 쓰지 않도록 그리드마다 복사본을 만든다.
function getItem() {
  return {
    items: JSON.parse(JSON.stringify(G_TREE_CHILD_DATA)),
    fields: G_TREE_CHILD_FIELDS,
  };
}

// 행 이동 설정.
// allowChangeParent: false → 같은 부모 안에서 순서만 바꾼다.
// allowChangeParent: true  → 다른 부모로 옮길 수 있고, 행 가운데에 놓으면 그 행의 자식이 된다.
var moveRowTreeExamples = [
  { id: 'sameParent', allowChangeParent: false },
  { id: 'changeParent', allowChangeParent: true },
];
