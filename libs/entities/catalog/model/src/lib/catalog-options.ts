import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CATALOG_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['published', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'published',
    label: 'Published',
    tone: 'success',
    next: ['draft', 'archived'],
    step: 'Publish',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: [],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type CatalogStatus = ChoiceIn<typeof CATALOG_STATUSES>;

export const CATALOG_LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English', tone: 'neutral' },
  { value: 'de', label: 'German', tone: 'neutral' },
  { value: 'es', label: 'Spanish', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type CatalogLanguage = ChoiceIn<typeof CATALOG_LANGUAGE_OPTIONS>;
