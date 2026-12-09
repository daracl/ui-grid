var gridObj;

function writeTreeLazyLog(message) {
  const logElement = document.getElementById('lazyLog');
  const time = new Date().toLocaleTimeString();
  logElement.textContent = `[${time}] ${message}\n` + logElement.textContent;
}

document.addEventListener('DOMContentLoaded', function () {
  gridObj = Daracl.grid.create(document.getElementById('sample'), {
    selectionMode: 'cell',
    tree: {
      idField: 'id',
      hasChildrenField: 'hasChildren',
      // 폴더를 처음 펼칠 때만 호출된다. 반환한 행들이 해당 노드의 자식으로 추가된다.
      lazyLoad: (item, signal) => {
        writeTreeLazyLog(`요청: ${item.name} (${item.id})`);
        return fetchTreeLazyChildren(item, signal).then(
          (children) => {
            writeTreeLazyLog(`응답: ${item.name} → ${children.length}건`);
            return children;
          },
          (error) => {
            if (error.name === 'AbortError') {
              writeTreeLazyLog(`취소: ${item.name} (setItems로 요청이 abort 됨)`);
            } else {
              writeTreeLazyLog(`실패: ${item.name} → ${error.message} (다시 펼치면 재시도)`);
            }
            throw error;
          },
        );
      },
    },
    fields: getTreeLazyFields(),
    items: getTreeLazyRootItems(),
    toolbar: {
      enabled: true,
      height: 40,
      items: [
        [
          {
            position: 'left',
            children: [
              {
                label: '다시 조회(setItems)',
                renderer: { type: 'button' },
                click: () => {
                  // 진행 중인 지연 로딩 요청은 abort 되고 늦게 온 응답은 무시된다.
                  gridObj.setItems(getTreeLazyRootItems());
                  writeTreeLazyLog('setItems: 최상위 노드 다시 조회');
                },
              },
              {
                label: '전체열기',
                renderer: { type: 'button' },
                click: () => gridObj.expandAll(),
              },
              {
                label: '전체닫기',
                renderer: { type: 'button' },
                click: () => gridObj.collapseAll(),
              },
              {
                label: '변경 행 확인',
                renderer: { type: 'button' },
                click: () => {
                  // 지연 로딩으로 추가된 행은 조회(R) 상태라 변경 행에 포함되지 않는다.
                  writeTreeLazyLog(`변경 행: ${gridObj.getChangedItems().length}건 / 로드된 행: ${gridObj.getAllItems().length}건`);
                },
              },
            ],
          },
        ],
      ],
    },
  });
});
