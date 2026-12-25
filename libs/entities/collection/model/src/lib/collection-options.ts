import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const COLLECTION_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['published'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'published',
    label: 'Published',
    tone: 'success',
    next: ['archived'],
    step: 'Publish',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['published'],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type CollectionStatus = ChoiceIn<typeof COLLECTION_STATUSES>;

export const COLLECTION_KIND_OPTIONS = [
  { value: 'editorial', label: 'Picked by us', tone: 'primary' },
  { value: 'automatic', label: 'Automatic', tone: 'neutral' },
  { value: 'seasonal', label: 'Seasonal', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type CollectionKind = ChoiceIn<typeof COLLECTION_KIND_OPTIONS>;
