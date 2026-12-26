import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** Whether whoever saved it hears about new things that fit. */
export const SAVED_SEARCH_STATUSES = [
  {
    value: 'watching',
    label: 'We tell you',
    tone: 'primary',
    next: ['quiet'],
    isOpen: true,
  },
  { value: 'quiet', label: 'Quiet', tone: 'neutral', next: ['watching'] },
] as const satisfies readonly KindStatus[];

export type SavedSearchStatus = ChoiceIn<typeof SAVED_SEARCH_STATUSES>;
