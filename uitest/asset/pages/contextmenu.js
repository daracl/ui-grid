var gridObj;

function fn_init(initFlag) {
  const jsonInfo = getItem(4, 100, 20);

  gridDraw(document.getElementById('sample'), jsonInfo.items, jsonInfo.fields);
}

document.addEventListener('DOMContentLoaded', function () {
  fn_init(true);
});

function gridDraw(element, aaa, colItem) {
  gridObj = Daracl.grid.create(element, {
    selectionMode: 'multiCell', // row , cell , multiRow , multiCell	// 선택 방법.
    theme: G_GRID_THEME,
    height: 480,
    aside: {
      lineNumber: { enabled: true },
    },
    scroll: {
      vertical: {
        enable1: false,
        onUpdate: function (item) {
          // 스크롤 업데이트.
          //console.log(item);
          //return true;
        },
      },
      horizontal: {
        enabledWheel: true,
      },
    },

    fields: colItem,
    items: aaa,

    contextMenu: {
      enabledHeader: true,
      beforeActivate: function (info) {
        const field = info.field;
        const item = info.item;
        if (item) {
          gridObj.changeContextMenuHeader(item[field.name]);
        }
      },
      // 메뉴를 열 때마다 호출된다. { key, depth? } 또는 key 문자열 배열을 반환하면 해당 항목을 비활성화한다.
      // 여기서는 선택한 행이 없으면 하위 메뉴(depth 1)의 '선택 행만' 체크박스를 막는다.
      disableItem: function () {
        return gridObj.getSelectedRowIds().length > 0 ? [] : [{ key: 'dlSelectedOnly', depth: 1 }];
      },
      // checkValue: 클릭한 항목과 같은 메뉴(하위 메뉴 포함)의 체크박스 상태 { [key]: checked }
      callback: function (item, checkValue) {
        console.log(item.key, item, checkValue);
        document.getElementById('contextResult').textContent = `클릭: ${item.key}\n체크 값: ${JSON.stringify(checkValue)}`;

        if (item.key == 'copy') {
          gridObj.copyData();
        } else if (item.key == 'dl_csv') {
          gridObj.exportCsv({ selectedOnly: checkValue.dlSelectedOnly });
        } else if (item.key == 'dl_json') {
          gridObj.exportJson({ selectedOnly: checkValue.dlSelectedOnly });
        }
      },
      items: [
        { key: 'refresh', label: '새로고침' },
        {
          divider: true,
        },
        // checkbox 항목: 클릭해도 메뉴가 닫히지 않고, 다른 항목을 클릭할 때 callback 두 번째 인자로 값이 전달된다.
        { key: 'includeHeader', label: '헤더 포함', checkbox: true, checked: true }, // 초기 체크
        { key: 'trimValue', label: '공백 제거', checkbox: true }, // 초기 해제
        { key: 'locked', label: '변경 불가', checkbox: true, checked: true, disabled: true }, // 비활성
        {
          key: 'download',
          label: '다운로드(체크 옵션)',
          children: [
            { key: 'dlSelectedOnly', label: '선택 행만', checkbox: true },
            { divider: true },
            { key: 'dl_csv', label: 'CSV' },
            { key: 'dl_json', label: 'JSON' },
          ],
        },
        {
          divider: true,
        },
        {
          key: 'copy',
          hotkey: 'Ctrl+C',
        },
        {
          key: 'sql_create',
          label: 'sql생성',
          disabled: true,
          children: [
            { key: 'selectStar', label: 'select *' },
            { key: 'select', label: 'select column' },
            { key: 'insert', label: 'insert' },
            { key: 'update', label: 'update' },
            { key: 'delete', label: 'delete' },
            { key: 'drop', label: 'drop' },
          ],
        },
        {
          key: 'exportFile',
          children: [
            { key: 'excel' },
            { key: 'csv' },
            { key: 'pdf' },
            { key: 'json' },
          ],
        },
        {
          key: 'create_ddl',
          label: 'DDL 보기',
          hotkey: 'Ctrl+shift+C',
        },
        {
          key: 'mybatis-sql_create',
          label: 'mybatis Sql생성',
          children: [
            { key: 'mybatis_insert', label: 'insert', mode: 'insert', param_yn: 'Y' },
            { key: 'mybatis_update', label: 'update', mode: 'update', param_yn: 'Y' },
            { key: 'mybatis_delete', label: 'delete', mode: 'delete', param_yn: 'Y' },
          ],
        },
        {
          key: 'export',
          label: '내보내기',
          children: [
            { key: 'export_data', label: '데이타 내보내기' },
            { key: 'export_column', label: '컬럼정보 내보내기' },
          ],
        },
      ],
    },
  });
}
