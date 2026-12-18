var gridObjs = {};

function loadGrid() {
  moveRowTreeExamples.forEach(function (example) {
    const jsonInfo = getItem();

    gridObjs[example.id] = gridDraw(document.getElementById(example.id), jsonInfo.items, jsonInfo.fields, example);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid();
});

function gridDraw(element, items, fields, example) {
  return Daracl.grid.create(element, {
    selectionMode: 'multiRow',
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },
    tree: {
      expandDepth: 2,
    },
    fields: fields,
    items: items,
    body: {
      rowMove: {
        enabled: true,
        // 트리 컬럼(이름)이나 aside 드래그 핸들을 잡고 옮긴다
        dragHandle: 'name',
        allowChangeParent: example.allowChangeParent,
        // 드래그 중 위치가 바뀔 때마다 호출된다. position 은 before / after / inside
        dragOver(dragInfo) {
          console.log(example.id, 'dragOver', dragInfo.position, dragInfo.dropItemIdx);
        },
        drop(dragInfo) {
          console.log(example.id, 'drop', dragInfo.position, dragInfo.dropItemIdx, dragInfo.moveItems);
        },
        // 드롭이 취소돼도 호출된다
        dragEnd(dragInfo) {
          console.log(example.id, 'dragEnd', dragInfo.position, dragInfo.dropItemIdx);
        },
      },
    },
  });
}
