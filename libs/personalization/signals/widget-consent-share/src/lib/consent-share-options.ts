/** One line in the studio. */
export interface ConsentShareFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface ConsentShareOptions {
  readonly title: string;
  readonly facts: readonly ConsentShareFact[];
}

export const CONSENT_SHARE_DEFAULTS: ConsentShareOptions = {
  title: 'Consent',
  facts: [
    {
      name: 'Allowed everything',
      value: '58 %',
      note: 'Of visitors this week',
    },
    {
      name: 'Only what is needed',
      value: '29 %',
      note: 'No personalisation',
    },
    {
      name: 'Not decided',
      value: '13 %',
      note: 'Treated as no',
    },
  ],
};

/** Fills the gaps. */
export function readConsentShareOptions(
  options: Partial<ConsentShareOptions> = {},
): ConsentShareOptions {
  return { ...CONSENT_SHARE_DEFAULTS, ...options };
}
