import { LayoutItem } from '@marketplace/core/layout/util';

/** A line to drag between two panes. Everything is in percent. */
export interface PaneLine {
  readonly before: number;
  readonly after: number;
  /** How wide both are together, which stays the same. */
  readonly together: number;
  /** The part of the row the line can be in. */
  readonly start: number;
  readonly room: number;
  readonly only: LayoutItem['only'];
}

/** Screens with different panes also have lines in different places. */
export function paneLines(
  items: readonly LayoutItem[],
  sizes: readonly number[],
  smallest: number,
): readonly PaneLine[] {
  const differ = items.some(({ only }) => only);
  const screens = differ ? (['phone', 'desktop'] as const) : [undefined];
  return screens.flatMap((screen) => {
    const here = [...items.keys()].filter(
      (index) => !items[index].only || items[index].only === screen,
    );
    const total = here.reduce((sum, index) => sum + sizes[index], 0);
    let passed = 0;
    return here.slice(1).map((after, index) => {
      const before = here[index];
      const together = sizes[before] + sizes[after];
      const start = ((passed + smallest) / total) * 100;
      const room = ((together - smallest * 2) / total) * 100;
      passed += sizes[before];
      return { before, after, together, start, room, only: screen };
    });
  });
}
