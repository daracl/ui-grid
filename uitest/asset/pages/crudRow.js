var gridObj;

function loadGrid(initFlag) {
  const jsonInfo = getItem();

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  loadGrid(true);
});

function gridDraw(element, aaa, colItem, message) {
  gridObj = Daracl.grid.create(element, {
    style: 'striped',
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    editable: true,
    deleteMode: 'soft',
    // 저장하지 않은 추가 행은 삭제 표시 없이 바로 뺀다.
    softDeleteNewRows: false,
    aside: {
      lineNumber: { enabled: true },
      rowCheckbox: {
        enabled: true,
        width: 27,
      },
      modifyInfo: { enabled: true },
    },
    fields: [
      ...colItem,
      {
        // 삭제 표시 행에서도 눌리는 휴지통 버튼. 누를 때마다 삭제 표시를 켜고 끈다.
        name: '$trash',
        label: '삭제',
        width: 60,
        editable: false,
        sort: false,
        enabledOnDeleted: true,
        getValue: ({ item }) => (gridObj && gridObj.getItemStatus(item.id) === 'D' ? '취소' : '삭제'),
        renderer: {
          type: 'button',
          click(info) {
            const rowId = info.item.id;
            if (gridObj.getItemStatus(rowId) === 'D') gridObj.restoreItems([rowId]);
            else gridObj.removeItems([rowId]);
          },
        },
      },
    ],
    items: aaa,
    toolbar: {
      enabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                renderer: { type: 'button', icon: 'add' },
                label: '행 추가',
                click(info) {
                  gridObj.createItem({});
                },
              },
              {
                renderer: { type: 'button', icon: 'delete' },
                label: '선택 행 삭제',
                click(info) {
                  gridObj.removeItems(gridObj.getSelectedRowIds());
                },
              },
              {
                renderer: { type: 'button', icon: 'delete' },
                label: '체크된 행 삭제',
                click(info) {
                  gridObj.removeItems(gridObj.getCheckedIds());
                },
              },
              {
                renderer: { type: 'button' },
                label: '체크된 행 삭제 취소',
                click(info) {
                  gridObj.restoreItems(gridObj.getCheckedIds());
                },
              },
              {
                renderer: { type: 'button' },
                label: '삭제 모양 바꾸기',
                click(info) {
                  // 삭제 표시 모양은 --dg-row-delete-* 변수로 바꾼다.
                  const style = element.querySelector('.daracl-grid').style;
                  const custom = style.getPropertyValue('--dg-row-delete-bg') === '';
                  const values = {
                    '--dg-row-delete-bg': 'rgba(220, 53, 69, 0.18)',
                    '--dg-row-delete-color': '#b02a37',
                    '--dg-row-delete-decoration': 'line-through',
                    '--dg-row-delete-opacity': '1',
                  };
                  for (const name in values) {
                    if (custom) style.setProperty(name, values[name]);
                    else style.removeProperty(name);
                  }
                },
              },
              {
                renderer: { type: 'button' },
                label: '변경 내역(console)',
                click(info) {
                  console.log('getChanges', gridObj.getChanges());
                },
              },
            ],
          },
        ],
      ],
    },
  });
}
