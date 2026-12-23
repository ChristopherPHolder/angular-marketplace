/** What a market can choose about this widget. */
export interface PartnerStatusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARTNER_STATUS_DEFAULTS: PartnerStatusOptions = {
  title: 'Partners',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPartnerStatusOptions(
  options: Partial<PartnerStatusOptions> = {},
): PartnerStatusOptions {
  const chosen = { ...PARTNER_STATUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
