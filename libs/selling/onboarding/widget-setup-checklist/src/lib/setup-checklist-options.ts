/** What a market can choose about this widget. */
export interface SetupChecklistOptions {
  readonly title: string;
  /** What it does once everything is done. */
  readonly whenComplete: 'hide' | 'say';
  /** Whether people without a shop are asked to open one. */
  readonly invitesOthers: boolean;
}

export const SETUP_CHECKLIST_DEFAULTS: SetupChecklistOptions = {
  title: 'Until the first buyers come',
  whenComplete: 'hide',
  invitesOthers: true,
};

/** Fills the gaps. */
export function readSetupChecklistOptions(
  options: Partial<SetupChecklistOptions> = {},
): SetupChecklistOptions {
  return { ...SETUP_CHECKLIST_DEFAULTS, ...options };
}
