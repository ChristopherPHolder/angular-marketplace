import { Screen } from '@marketplace/core/configuration/util';

/** `rail` is `tabs` on their side: a column of icons with a word below each. */
export type MenuArrangement = 'row' | 'column' | 'tabs' | 'rail';

/** Frames that keep the menu in sight, and how it fits there. In others it opens as a list. */
const IN_SIGHT: Readonly<
  Record<string, Partial<Record<Screen, MenuArrangement>>>
> = {
  'header-and-footer': { desktop: 'row' },
  'bottom-tabs': { phone: 'tabs', desktop: 'rail' },
  'split-screen': { desktop: 'row' },
  magazine: { phone: 'row', desktop: 'row' },
  kiosk: { phone: 'row', desktop: 'row' },
};

export function menuFor(frame: string, screen: Screen): MenuArrangement {
  return IN_SIGHT[frame]?.[screen] ?? 'column';
}
