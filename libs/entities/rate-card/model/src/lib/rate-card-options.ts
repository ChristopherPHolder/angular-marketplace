import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const RATE_CARD_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['active', 'retired'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'active',
    label: 'In use',
    tone: 'success',
    next: ['retired'],
    step: 'Make active',
  },
  {
    value: 'retired',
    label: 'Retired',
    tone: 'neutral',
    next: [],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type RateCardStatus = ChoiceIn<typeof RATE_CARD_STATUSES>;

export const RATE_CARD_ZONE_OPTIONS = [
  { value: 'local', label: 'Local', tone: 'success' },
  { value: 'national', label: 'National', tone: 'primary' },
  { value: 'abroad', label: 'Abroad', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type RateCardZone = ChoiceIn<typeof RATE_CARD_ZONE_OPTIONS>;
