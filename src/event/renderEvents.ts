import type { ViewCellRenderer } from '@/renderer/ViewCellRenderer';
import type { Config } from '@/types/GridConfig';
import { stopPreventCancel } from '@/util/eventUtils';
import { getCellInfo } from '@/util/gridUtils';
import type { CellInfo } from '@/types/GridConfig';

/**
 * click event
 * @param cfg config
 * @param contentElement cell element
 * @param context renderer
 */
export const viewRendererClickEvent = (
  cfg: Config,
  contentElement: HTMLElement,
  context: ViewCellRenderer,
  selectCell?: (event: Event, cell: HTMLElement, info: CellInfo) => void,
) => {
  if (!context.isClickEnabled() && !selectCell) return;

  cfg.eventManager.on({ el: contentElement, type: 'pointerdown' }, (e: UIEvent) => {
    if (selectCell) {
      const pointer = e as PointerEvent;
      if (pointer.button !== 0 || pointer.isPrimary === false) return;
      if (contentElement.closest('.dg-disabled, .dg-hide')) return;
    }
    // URL 링크는 기본 이동과 Ctrl 클릭 등을 유지한다.
    if (context.isClickEnabled() || (selectCell && contentElement.tagName !== 'A')) stopPreventCancel(e);
    else e.stopPropagation();
    const eventElement = e.target as HTMLElement;
    const cellElement = context.getClosestCellElement(eventElement);
    const cellInfo = getCellInfo(cfg, cellElement);

    selectCell?.(e, cellElement, cellInfo);
    context.click(e, cellElement, cellInfo);
  });
};
