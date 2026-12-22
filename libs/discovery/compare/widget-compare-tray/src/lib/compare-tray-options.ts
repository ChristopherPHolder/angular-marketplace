/** What a market can choose about this widget. */
export interface CompareTrayOptions {
  readonly title: string;
}

export const COMPARE_TRAY_DEFAULTS: CompareTrayOptions = {
  title: 'Side by side',
};

/** Fills the gaps. */
export function readCompareTrayOptions(
  options: Partial<CompareTrayOptions> = {},
): CompareTrayOptions {
  return { ...COMPARE_TRAY_DEFAULTS, ...options };
}
