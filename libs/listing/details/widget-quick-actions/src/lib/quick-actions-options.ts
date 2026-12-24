/** What a market can choose about this widget. */
export interface QuickActionsOptions {
  /** Also a button to have it on paper. */
  readonly print: boolean;
}

export const QUICK_ACTIONS_DEFAULTS: QuickActionsOptions = {
  print: true,
};

/** Fills the gaps. */
export function readQuickActionsOptions(
  options: Partial<QuickActionsOptions> = {},
): QuickActionsOptions {
  return { ...QUICK_ACTIONS_DEFAULTS, ...options };
}
