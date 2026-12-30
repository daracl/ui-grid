# DaraGrid (@daracl/grid)

[한국어](./README.md) | **English**

A framework-agnostic data grid library written in pure TypeScript.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/daracl/ui-grid/blob/main/LICENSE)
[![npm version](https://badge.fury.io/js/@daracl%2Fgrid.svg)](https://badge.fury.io/js/@daracl%2Fgrid)
[![npm](https://img.shields.io/npm/d18m/%40daracl%2Fgrid)](https://github.com/daracl/ui-grid/releases)
[![minzipped size](https://img.shields.io/bundlephobia/minzip/@daracl%2Fgrid)](https://bundlephobia.com/package/@daracl%2Fgrid)
[![Documentation](https://img.shields.io/badge/docs-daracl.github.io-4c9aff)](https://daracl.github.io/ui-grid/)

## Vue · React Versions

For Vue or React projects, check out the framework-specific versions of DaraGrid.

- [Vue version — ui-grid-vue](https://github.com/daracl/ui-grid-vue)
- [React version — ui-grid-react](https://github.com/daracl/ui-grid-react)

## Documentation

📖 **<https://daracl.github.io/ui-grid/>**

The documentation site covers every option, renderer, and API method, along with live examples.
That URL always points to the newest release; to open a specific version, use `https://daracl.github.io/ui-grid/<version>/` (for example, [0.0.12](https://daracl.github.io/ui-grid/0.0.12/)).

## Browser Support

![Chrome](https://raw.github.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png) | ![Firefox](https://raw.github.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png) | ![Safari](https://raw.github.com/alrra/browser-logos/master/src/safari/safari_48x48.png) | ![Opera](https://raw.github.com/alrra/browser-logos/master/src/opera/opera_48x48.png) | ![Edge](https://raw.github.com/alrra/browser-logos/master/src/edge/edge_48x48.png)
--- | --- | --- | --- | --- |
Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ |

<p>
<img src="https://github.com/daracl/daracl.grid/blob/main/demo.gif?raw=true"/>
</p>

## Key Features

- List and Tree data modes
- Cell/row inline editing with value validation
- Sorting, column resizing, multi-level headers (colspan/rowspan), left/right fixed columns
- Row/cell selection (single & multiple), row drag & drop
- Search (simple/full mode), paging, summary rows
- Toolbar, context menu, header help/tooltips
- Undo/redo history, copy & paste
- Light/dark themes and style presets (`default`, `striped`, `borderless`, `list`)
- A wide range of cell renderers (text, number, dropdown, checkbox, switch, date, image, link, sparkline, and more)

## Installation

```sh
pnpm add @daracl/grid
# or
yarn add @daracl/grid
# or
npm install @daracl/grid
```

## Quick Start

```ts
import { DaraGrid } from '@daracl/grid';
import '@daracl/grid/style/daracl.grid.css';

const grid = DaraGrid.create(document.getElementById('grid'), {
  height: 400,
  editable: true,
  selectionMode: 'multiCell', // row, cell, multiRow, multiCell, none
  theme: 'light', // light, dark
  style: 'striped', // default, striped, borderless, list

  aside: {
    lineNumber: { enabled: true },
    rowCheckbox: { enabled: true },
  },

  header: {
    sort: { enabled: true },
    resize: { enabled: true },
  },

  fields: [
    { name: 'name', label: 'Name', width: 100 },
    { name: 'age', label: 'Age', width: 60, align: 'right', renderer: { type: 'number' } },
    {
      name: 'position',
      label: 'Position',
      width: 120,
      editRenderer: {
        type: 'dropdown',
        listItem: {
          labelField: 'label',
          valueField: 'value',
          list: [
            { label: 'Developer', value: 'dev' },
            { label: 'Designer', value: 'design' },
          ],
        },
      },
    },
  ],

  items: [
    { name: 'John Smith', age: 34, position: 'dev' },
    { name: 'Jane Doe', age: 29, position: 'design' },
  ],
});
```

You can also use it directly via a `<script>` tag with the UMD build.

```html
<link rel="stylesheet" href="./node_modules/@daracl/grid/style/daracl.grid.min.css" />
<script src="./node_modules/@daracl/grid/dist/daracl.grid.min.umd.js"></script>
<script>
  const grid = Daracl.grid.create(document.getElementById('grid'), {
    fields: [{ name: 'name', label: 'Name' }],
    items: [{ name: 'John Smith' }],
  });
</script>
```

## Grid Options

| key | Description | Default |
|-----|------|-----|
| rowIdField | Field name used as the unique row identifier | `''` |
| theme | Grid theme (`light`, `dark`). When omitted the grid follows the closest ancestor's `data-daracl-theme` attribute, and falls back to `light` without one | not set |
| height, width | Grid height/width (`auto` or a pixel number) | `auto` |
| style | Body style preset (`default`, `striped`, `borderless`, `list`) | `default` |
| selectionMode | Selection mode (`row`, `cell`, `multiRow`, `multiCell`, `none`) | `row` |
| hoverMode | Hover mode (`row`, `cell`, `none`) | Derived from `selectionMode` |
| deleteMode | Delete mode (`hard`, `soft`) | `soft` |
| softDeleteNewRows | Whether unsaved new rows are also kept as delete-marked rows in soft mode. `false` removes them immediately | `true` |
| editable | Enable cell editing | `false` |
| enableWidthFixed | Fix column widths | `false` |
| enableTooltip | Enable cell tooltips | `false` |
| fixedLeftIndex / fixedRightIndex | Left/right fixed column index (`-1` disables it) | `-1` |
| fields | Column definitions (see [Field options](#field-column-options)) | `[]` |
| items | Grid row data | `[]` |
| header | Header options (`view`, `height`, `sort`, `resize`, `help`, `drag`, etc.) | - |
| aside | Left-side auxiliary columns (`lineNumber`, `rowCheckbox`, `modifyInfo`) | - |
| body | Body options (`row.height`, `cellClick`, `cellDblClick`, `rowMove`, `keyNavHandler`, `pasteBefore/After`, etc.) | - |
| scroll | Scroll options (`vertical`, `horizontal`) | - |
| search | Search options (`enabled`, `mode: simple|full`, `useRememberValue`, etc.) | disabled |
| toolbar | Toolbar options (`enabled`, `items`) | disabled |
| summary | Summary row options (`position`, `items`) | - |
| footer | Footer paging/selection-info display options | disabled |
| paging | Paging info (`totalCount`, `page`, `pageSize`, `unitPage`) | - |
| contextMenu | Right-click context menu options | - |
| tree | Tree mode options (`idField`, `parentIdField`, `childrenField`, `isFlatData`, `lazyLoad`, `hasChildrenField`, etc.). Omit it to use list mode | `undefined` |
| groupingFields | Fields used to order nested detail groups; repeated values display only on the first row | `[]` |
| rowSpanFields | Fields whose consecutive equal values are vertically merged, from outermost to innermost; independent of `groupingFields` | `[]` |
| groupSummaryFields | Group aggregate definitions: { field, expression } | `[]` |
| showGroupSummary / showGrandSummary | Whether to show leaf-group subtotal / grand-total rows | `true` |
| dataTypeFormatter | Default formatting (prefix/suffix/fixed) for `money` and `number` types | - |
| i18n | Localization message resources | - |

See [`src/types/GridOptions.d.ts`](./src/types/GridOptions.d.ts) for the full type definitions.

## Field (Column) Options

| key | Description | Default |
|-----|------|-----|
| name | Data field name | - |
| label | Header label | - |
| width | Column width (px) | - |
| align | Text alignment (`left`, `center`, `right`) | `center` |
| hidden | Hide the column | `false` |
| sort | Allow sorting | `false` |
| editable | Whether the column is editable (applies when the grid's `editable` is `true`) | `true` |
| renderer | View renderer type/options (`type` plus renderer-specific options) | `{ type: 'text' }` |
| editRenderer | Edit renderer type/options | `{ type: 'text' }` |
| defaultValue | Default value used when adding a row | `''` |
| displayFormat | Value display format (e.g. `{ type: 'number', format: '0,0' }`) | - |
| cellClassName | Cell class name, or a `(rowInfo) => string` callback | - |
| tooltip | Cell tooltip (`enabled`, `content`) | disabled |
| headerHelp | Header help text or callback | - |
| children | Sub-columns used to build multi-level headers | - |

See [`src/types/GridField.d.ts`](./src/types/GridField.d.ts) for the full type definitions.

## Renderer Types

| Category | Available `type` values |
|-----|-----|
| view (`renderer.type`) | `text`, `number`, `password`, `dropdown`, `checkbox`, `bar`, `button`, `html`, `image`, `link`, `sparkline`, `sparklineBar`, `tree`, `custom` |
| edit (`editRenderer.type`) | `text`, `number`, `password`, `textarea`, `dropdown`, `autocomplete`, `checkbox`, `switch`, `range`, `date`, `custom` |
| aside | `lineNumber`, `rowCheckbox`, `modifyInfo`, `rowDragHandle` |

Renderers are registered in [`src/constantRenders.ts`](./src/constantRenders.ts), with per-type implementations under `src/renderer/view`, `src/renderer/edit`, and `src/renderer/toolbar`.

### autocomplete edit renderer

Shows the items that contain the typed text as a suggestion list. Move with `↑`/`↓` and pick with `Enter` or a click; the label of the picked item is stored as the cell value. Values that are not in the list can still be typed.

```js
{
  name: 'city',
  editRenderer: {
    type: 'autocomplete',
    // An array or a callback. The callback receives the typed text (info.keyword), e.g. for a server lookup.
    listItem: { list: ['Seoul', 'Busan', 'Daegu'] },
    // listItem: { list: (info, callback) => fetchCities(info.keyword).then(callback) },
    autocomplete: { minLength: 1, maxItems: 20, delay: 200, strict: false },
  },
}
```

| Option | Description | Default |
|-----|-----|-----|
| `autocomplete.minLength` | Number of characters before suggestions appear (0 shows them for an empty value) | `1` |
| `autocomplete.maxItems` | Maximum number of suggestions shown | `20` |
| `autocomplete.delay` | Wait time (ms) before the list callback is called | `200` |
| `autocomplete.strict` | Accept only values in the list. Checked only when `listItem.list` is an array | `false` |

## Main API (`DaraGrid` instance)

| Method | Description |
|-----|-----|
| `DaraGrid.create(element, options, message?)` | Create a grid instance |
| `DaraGrid.instance(elementOrId)` | Look up an existing grid instance |
| `getItems()` | Get displayed data rows for the current page, search, and tree expansion state |
| `getAllItems()` | Get all loaded source rows regardless of paging, search, or collapsed tree nodes |
| `setItems(items)` / `clearItems()` | Set/clear row data |
| `addItems(items, opts?)` / `createItem(item, opts?)` / `removeItems(ids)` | Add/remove rows |
| `restoreItems(ids)` | Clear the soft-delete mark and return rows to their previous status. Returns the restored row IDs |
| `getChangedItems()` | Get only added, modified, or deleted rows |
| `getChanges()` | Get changed rows split into `{ created, updated, deleted }` |
| `getItemStatus(rowId)` | Get a row status (`C` created, `U` updated, `D` delete-marked, `R` unchanged) |
| `getSelection()` / `getSelectedRows()` / `getSelectedRowIds()` | Get selection info |
| `getCheckedItems(names?)` / `setAllCheckedItems(checked)` | Get/set checkbox state |
| `search(keyword, opts)` | Search the data |
| `exportPdf(options?)` | Download all rows in the current view, including group summaries, as PDF |
| `setTheme(themeName)` / `setStyle(styleName)` | Change theme/style |
| `expandAll()` / `collapseAll()` | Expand/collapse all nodes in tree mode |
| `copyData()` | Copy the current selection to the clipboard |
| `destroy()` | Destroy the grid instance |

See [`src/DaraGrid.ts`](./src/DaraGrid.ts) and the [typedoc API docs](https://ui.daracl.com) for the full API.

`getItems()` retains its existing scope. `getAllItems()` returns a flat array including collapsed descendants and soft-deleted rows. Both exclude virtual group rows and internal fields and return shallow row copies. External paging includes only rows already loaded into the grid.

Soft deletion preserves rows and marks them as deleted, including descendants of a selected tree parent. All IDs are validated before any soft deletion takes place. Hard deletion removes rows and records each `removeItems()` call as one Undo/Redo entry.

`restoreItems(ids)` returns delete-marked rows to the status they had before deletion (`R`, `U`, or `C`), even after the Undo history has been cleared, and is recorded as one Undo/Redo entry. In a tree it also restores descendants and any delete-marked ancestors. Delete-marked rows cannot be edited; set the field option `enabledOnDeleted: true` to keep a cell (such as a button renderer) clickable on those rows. With `softDeleteNewRows: false`, `removeItems()` removes unsaved new rows immediately instead of marking them. The look of delete-marked rows can be changed with `--dg-row-delete-bg`, `--dg-row-delete-color`, `--dg-row-delete-decoration`, and `--dg-row-delete-opacity`; without them the rows stay half-transparent as before.

Without `footer.paging.callback`, filtering and sorting run before local pagination, and the total count follows the filtered rows. With a callback, external pagination preserves the supplied total count and loaded current-page rows.

`header.sort.customSorting` receives shallow copies of data rows, sort descriptors, and sort options. Return each input row exactly once without changing its ID; sorting and returning the input array is supported. Legacy `ViewItem[]` results also remain supported. Invalid, duplicate, or missing IDs cause an error. List/group rows are sorted before pagination, excluding virtual rows. Trees invoke the callback separately for each sibling array to preserve hierarchy. The callback type is exported as `CustomSortingCallback`.

`tree.lazyLoad` loads child nodes the first time a folder is expanded. Rows whose `hasChildrenField` (default `'hasChildren'`) is true are shown as folders even without `children`. Loaded rows are added in read (R) state and are not recorded as changes or in Undo/Redo history. A rejected load leaves the folder collapsed and retries on the next expand; `setItems()` and `destroy()` abort the `signal` and ignore late responses. Search, sorting, `expandAll()`, and exports only cover nodes that are already loaded. See `uitest/treeLazyLoad.html`.

```ts
DaraGrid.create('#grid', {
  tree: {
    idField: 'id',
    hasChildrenField: 'hasChildren',
    lazyLoad: (item, signal) => fetch(`/api/nodes?pid=${item.id}`, { signal }).then((res) => res.json()),
  },
  fields: [{ name: 'name', renderer: { type: 'tree' } }],
  items: [{ id: 'dept-1', name: 'Sales', hasChildren: true }],
});
```

`exportPdf()` accepts `fileName`, `title`, `author`, `pageSize`, `orientation`, `margin`, `fontName`, and `fontSize`. Grouped grids suppress repeated group values like the grid view and preserve cell background colors and borders. Bar and sparkline renderers are exported as vector charts. The bundled Noto Sans KR font supports Korean text by default; custom TTF/OTF font data can still be provided when needed.

```ts
await grid.exportPdf({
  fileName: 'orders.pdf',
  title: 'Orders',
  orientation: 'landscape',
  fontSize: 9,
});
```

## Development

```sh
pnpm install
pnpm dev        # start the vite dev server, auto-opens /uitest/index.html
pnpm test       # run Jest unit tests
pnpm pwtest     # run Playwright UI tests (first time: pnpm exec playwright install chromium)
pnpm build      # production build (ESM/CJS + UMD)
pnpm docs:gen   # generate typedoc API docs
```

Manual/visual test pages for each feature are available under `uitest/*.html` (editing, tree, sorting, search, paging, context menu, row move, and more).

## License

Daracl is under [MIT License](./LICENSE).
