/** One line in the studio. */
export interface AutomatedSharePart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface AutomatedShareOptions {
  readonly title: string;
  readonly parts: readonly AutomatedSharePart[];
}

export const AUTOMATED_SHARE_DEFAULTS: AutomatedShareOptions = {
  title: 'Automated decisions',
  parts: [
    {
      name: 'Detection',
      share: 72,
      text: 'Found by rules before anybody reported it',
    },
    {
      name: 'Decision',
      share: 31,
      text: 'Decided without a person looking',
    },
    {
      name: 'Statement',
      share: 88,
      text: 'Written from a template',
    },
  ],
};

/** Fills the gaps. */
export function readAutomatedShareOptions(
  options: Partial<AutomatedShareOptions> = {},
): AutomatedShareOptions {
  return { ...AUTOMATED_SHARE_DEFAULTS, ...options };
}
