// 행 높이(body.row.height) 예제
// - 기본 26px, 최소 22px. 22 보다 작은 값을 넣으면 22 로 적용된다.
// - 행 높이는 그리드를 만들 때 정해지므로, 값을 바꾸면 그리드를 다시 만든다.
// - 체크박스·switch·dropdown·button 등 셀 안 요소는 행 높이에 맞춰 세로 가운데 정렬되고, 낮은 행에서는 크기가 줄어든다.
var gridObj;

const COUNTRY_LIST = [
  { name: 'KOREA', cd: 'ko' },
  { name: 'USA', cd: 'en' },
  { name: 'CHINA', cd: 'zh' },
  { name: 'JAPAN', cd: 'jp' },
];

// 화면이 매번 같도록 난수 없이 행 데이터를 만든다.
function createItems(count) {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      id: i + 1,
      product: businessProduct(i),
      customer: businessCustomer(i),
      amount: (i + 1) * 12000,
      rate: ((i * 37) % 201) - 100,
      trend: [0, 1, 2, 3, 4, 5].map((n) => ((i + 3) * (n + 7) * 13) % 100),
      active: i % 3 === 0 ? 'N' : 'Y',
      use: i % 2 === 0 ? '사용함' : '사용 안 함',
      country: COUNTRY_LIST[i % COUNTRY_LIST.length].cd,
    });
  }
  return items;
}

const FIELDS = [
  { name: 'product', label: '상품', width: 140 },
  { name: 'customer', label: '고객', width: 120 },
  { name: 'amount', label: '금액', width: 90, renderer: { type: 'number' } },
  {
    name: 'rate',
    label: '증감(bar)',
    width: 90,
    renderer: { type: 'bar', rule: { minimum: -100, maximum: 100 } },
  },
  {
    name: 'trend',
    label: '추이(sparkline)',
    width: 110,
    renderer: { type: 'sparkline', refValue: (field, value) => ({ value }) },
  },
  {
    name: 'active',
    label: 'checkbox',
    width: 80,
    renderer: 'checkbox',
    editRenderer: { type: 'checkbox', trueValue: 'Y', falseValue: 'N', showLabel: true },
  },
  {
    name: 'use',
    label: 'switch',
    width: 110,
    renderer: 'switch',
    editRenderer: { type: 'switch', trueValue: '사용함', falseValue: '사용 안 함', showLabel: true },
  },
  {
    name: 'country',
    label: 'dropdown',
    width: 100,
    renderer: { type: 'dropdown' },
    editRenderer: {
      type: 'dropdown',
      listItem: { labelField: 'name', valueField: 'cd', list: COUNTRY_LIST },
    },
  },
  {
    name: 'detail',
    label: 'button',
    width: 90,
    editable: false,
    renderer: {
      type: 'button',
      variant: 'primary',
      // 버튼 글자는 refValue 의 label 로 지정한다(없으면 셀 값을 표시).
      refValue: () => ({ label: '상세' }),
      click: (info) => console.log('상세', info),
    },
  },
];

const ITEMS = createItems(40);

function drawGrid(rowHeight) {
  const element = document.getElementById('sample');
  gridObj?.destroy();

  gridObj = Daracl.grid.create(element, {
    editable: true,
    selectionMode: 'multiCell',
    theme: G_GRID_THEME,
    height: 420,
    rowIdField: 'id',
    aside: {
      lineNumber: { enabled: true },
      rowCheckbox: { enabled: true, width: 27 },
    },
    body: {
      row: {
        // 기본 26, 최소 22
        height: rowHeight,
      },
    },
    fields: FIELDS,
    items: ITEMS,
  });

  // 실제로 적용된 행 높이를 표시한다(22 미만은 22 로 적용).
  const row = element.querySelector('.dg-body tr.dg-row');
  const applied = row ? Math.round(row.getBoundingClientRect().height) : rowHeight;
  document.getElementById('appliedHeight').textContent =
    applied === rowHeight ? `적용: ${applied}px` : `입력 ${rowHeight}px → 적용 ${applied}px (최소 22px)`;

  document.querySelectorAll('.row-height-controls button[data-height]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.height) === rowHeight));
  });
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.row-height-controls button[data-height]').forEach((button) => {
    button.addEventListener('click', () => drawGrid(Number(button.dataset.height)));
  });
  document.getElementById('applyCustom').addEventListener('click', () => {
    const value = Number(document.getElementById('customHeight').value);
    if (value > 0) drawGrid(value);
  });

  drawGrid(22);
});
