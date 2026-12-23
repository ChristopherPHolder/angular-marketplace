/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PartnerOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PartnerStatus =
  | 'applied'
  | 'active'
  | 'paused'
  | 'declined'
  | 'ended';

/** In the order things usually go. */
export const PARTNER_STATUSES: readonly PartnerOption<PartnerStatus>[] = [
  { value: 'applied', label: 'Wants to join', tone: 'primary' },
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'declined', label: 'Declined', tone: 'neutral' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
];

export type PartnerKind = 'affiliate' | 'creator' | 'agency' | 'technology';

export const PARTNER_KIND_OPTIONS: readonly PartnerOption<PartnerKind>[] = [
  { value: 'affiliate', label: 'Recommends us', tone: 'primary' },
  { value: 'creator', label: 'Creator', tone: 'warning' },
  { value: 'agency', label: 'Agency', tone: 'success' },
  { value: 'technology', label: 'Technology', tone: 'neutral' },
];

export type PartnerLevel = 'registered' | 'silver' | 'gold';

export const PARTNER_LEVEL_OPTIONS: readonly PartnerOption<PartnerLevel>[] = [
  { value: 'registered', label: 'Registered', tone: 'neutral' },
  { value: 'silver', label: 'Silver', tone: 'primary' },
  { value: 'gold', label: 'Gold', tone: 'warning' },
];

/** How to show an answer: `partnerOption(PARTNER_STATUSES, partner.status)`. */
export function partnerOption<Value extends string>(
  options: readonly PartnerOption<Value>[],
  value: Value,
): PartnerOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
