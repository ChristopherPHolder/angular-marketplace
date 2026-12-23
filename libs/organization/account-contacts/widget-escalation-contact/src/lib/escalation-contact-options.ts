/** One line in the studio. */
export interface EscalationContactTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface EscalationContactOptions {
  readonly title: string;
  readonly topics: readonly EscalationContactTopic[];
}

export const ESCALATION_CONTACT_DEFAULTS: EscalationContactOptions = {
  title: 'When it is urgent',
  topics: [
    {
      title: 'First the account manager',
      text: 'Within one working day.',
    },
    {
      title: 'Then the service desk',
      text: 'Every day from 7 to 19.',
    },
    {
      title: 'For outages',
      text: 'Call the emergency number.',
    },
  ],
};

/** Fills the gaps. */
export function readEscalationContactOptions(
  options: Partial<EscalationContactOptions> = {},
): EscalationContactOptions {
  return { ...ESCALATION_CONTACT_DEFAULTS, ...options };
}
