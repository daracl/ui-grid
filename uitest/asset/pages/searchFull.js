var gridObj;

function loadGrid() {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid();
});

function gridDraw(element, items, fields) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell',
    theme: G_GRID_THEME,
    // full 모드: 헤더의 검색 아이콘(또는 Ctrl+F)으로 패널을 연다.
    // 전체 검색, 여러 컬럼의 필터 조건(AND/OR), 컬럼 설정(표시·순서·너비·고정)을 다룬다.
    search: {
      enabled: true,
      mode: 'full',
    },
    fields: fields,
    items: items,
  });
}
