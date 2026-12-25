import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PARTNER_STATUSES = [
  {
    value: 'applied',
    label: 'Wants to join',
    tone: 'primary',
    next: ['active', 'declined'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['paused', 'ended'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active', 'ended'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'declined',
    label: 'Declined',
    tone: 'neutral',
    next: ['active'],
    step: 'Decline',
    isFinal: true,
  },
  {
    value: 'ended',
    label: 'Ended',
    tone: 'neutral',
    next: [],
    step: 'End it',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type PartnerStatus = ChoiceIn<typeof PARTNER_STATUSES>;

export const PARTNER_KIND_OPTIONS = [
  { value: 'affiliate', label: 'Recommends us', tone: 'primary' },
  { value: 'creator', label: 'Creator', tone: 'warning' },
  { value: 'agency', label: 'Agency', tone: 'success' },
  { value: 'technology', label: 'Technology', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PartnerKind = ChoiceIn<typeof PARTNER_KIND_OPTIONS>;

export const PARTNER_LEVEL_OPTIONS = [
  { value: 'registered', label: 'Registered', tone: 'neutral' },
  { value: 'silver', label: 'Silver', tone: 'primary' },
  { value: 'gold', label: 'Gold', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type PartnerLevel = ChoiceIn<typeof PARTNER_LEVEL_OPTIONS>;
