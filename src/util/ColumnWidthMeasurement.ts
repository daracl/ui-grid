/** 자동 맞춤 한 번 동안 텍스트 캐시와 DOM 일괄 측정을 관리한다. */
export class ColumnWidthMeasurement {
  public readonly textWidths = new Map<string, number>();
  public textStyleReady = false;
  public textCacheEnabled = true;
  public textCacheHits = 0;
  private readonly groups = new Map<
    Element,
    { fragment: DocumentFragment; tables: HTMLElement[]; cells: HTMLElement[] }
  >();

  public add(region: Element, table: HTMLElement, cell: HTMLElement): void {
    let group = this.groups.get(region);
    if (!group) {
      group = { fragment: document.createDocumentFragment(), tables: [], cells: [] };
      this.groups.set(region, group);
    }
    group.fragment.appendChild(table);
    group.tables.push(table);
    group.cells.push(cell);
  }

  public measure(maxWidth: number): number {
    try {
      for (const [region, group] of this.groups) region.appendChild(group.fragment);
      let width = 0;
      for (const group of this.groups.values()) {
        for (const cell of group.cells) {
          width = Math.max(width, cell.getBoundingClientRect().width);
          if (maxWidth > 0 && width >= maxWidth) return maxWidth;
        }
      }
      return width;
    } finally {
      for (const group of this.groups.values()) {
        for (const table of group.tables) table.remove();
      }
      this.groups.clear();
    }
  }
}
