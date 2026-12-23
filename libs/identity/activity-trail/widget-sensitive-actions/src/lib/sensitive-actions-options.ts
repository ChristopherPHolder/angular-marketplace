/** One line in the studio. */
export interface SensitiveActionsRecord {
  readonly who: string;
  readonly did: string;
  readonly when: string;
}

/** What a market can choose about this widget. */
export interface SensitiveActionsOptions {
  readonly title: string;
  readonly rows: readonly SensitiveActionsRecord[];
}

export const SENSITIVE_ACTIONS_DEFAULTS: SensitiveActionsOptions = {
  title: 'Sensitive actions',
  rows: [
    {
      who: 'Kim Berg',
      did: 'Changed a payout account',
      when: '09:12',
    },
    {
      who: 'Ari Novak',
      did: 'Exported the people list',
      when: '11:48',
    },
    {
      who: 'Sam Ortiz',
      did: 'Granted a role',
      when: '14:05',
    },
  ],
};

/** Fills the gaps. */
export function readSensitiveActionsOptions(
  options: Partial<SensitiveActionsOptions> = {},
): SensitiveActionsOptions {
  return { ...SENSITIVE_ACTIONS_DEFAULTS, ...options };
}
