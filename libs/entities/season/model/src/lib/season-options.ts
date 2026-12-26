import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SEASON_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['on-sale'],
    isOpen: true,
    step: 'Back to draft',
  },
  { value: 'on-sale', label: 'On sale', tone: 'success', next: ['ended'] },
  {
    value: 'ended',
    label: 'No longer sold',
    tone: 'neutral',
    next: ['on-sale'],
    step: 'End it',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type SeasonStatus = ChoiceIn<typeof SEASON_STATUSES>;
