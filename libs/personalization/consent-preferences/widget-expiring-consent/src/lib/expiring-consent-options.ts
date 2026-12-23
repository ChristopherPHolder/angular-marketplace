/** One line in the studio. */
export interface ExpiringConsentTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ExpiringConsentOptions {
  readonly title: string;
  readonly topics: readonly ExpiringConsentTopic[];
}

export const EXPIRING_CONSENT_DEFAULTS: ExpiringConsentOptions = {
  title: 'When consent runs out',
  topics: [
    {
      title: 'After a year',
      text: 'We ask again the next time the person visits.',
    },
    {
      title: 'No answer',
      text: 'Personalisation stops until there is a yes.',
    },
    {
      title: 'Withdrawn',
      text: 'What was collected for it is deleted.',
    },
  ],
};

/** Fills the gaps. */
export function readExpiringConsentOptions(
  options: Partial<ExpiringConsentOptions> = {},
): ExpiringConsentOptions {
  return { ...EXPIRING_CONSENT_DEFAULTS, ...options };
}
