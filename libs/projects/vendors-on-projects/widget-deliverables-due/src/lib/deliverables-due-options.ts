/** What a market can choose about this widget. */
export interface DeliverablesDueOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DELIVERABLES_DUE_DEFAULTS: DeliverablesDueOptions = {
  title: 'Next deliverable',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDeliverablesDueOptions(
  options: Partial<DeliverablesDueOptions> = {},
): DeliverablesDueOptions {
  return { ...DELIVERABLES_DUE_DEFAULTS, ...options };
}
