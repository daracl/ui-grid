var gridObjs = {};

function loadGrid() {
  fixedColumnExamples.forEach(function (example) {
    const jsonInfo = getItem();

    gridObjs[example.id] = gridDraw(document.getElementById(example.id), jsonInfo.items, jsonInfo.fields, example.options);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid();
});

function gridDraw(element, items, fields, exampleOptions) {
  return Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell',
    theme: G_GRID_THEME,
    aside: {
      lineNumber: { enabled: true },
    },
    scroll: {
      horizontal: {
        enabledWheel: true,
      },
    },
    fields: fields,
    items: items,
    ...exampleOptions,
  });
}
