/** How a menu fits into a frame. The form on a large screen is up to `styles.scss`. */
export interface MenuForm {
  readonly arrange: 'row' | 'column' | 'tabs';
  /** What it turns into from 48rem on. `rail` is a column of tabs. */
  readonly whenWide?: 'row' | 'column' | 'rail';
}

/** Frames that keep the menu in sight. In others it opens as a list. */
export const IN_SIGHT: Readonly<Record<string, MenuForm>> = {
  'header-and-footer': { arrange: 'column', whenWide: 'row' },
  'split-screen': { arrange: 'column', whenWide: 'row' },
  'bottom-tabs': { arrange: 'tabs', whenWide: 'rail' },
  dashboard: { arrange: 'row', whenWide: 'column' },
  magazine: { arrange: 'row' },
  kiosk: { arrange: 'row' },
};

export function menuFor(frame: string): MenuForm {
  return IN_SIGHT[frame] ?? { arrange: 'column' };
}
