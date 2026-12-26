import { describeKind } from '@marketplace/core/kinds/util';
import type { SavedSearch } from './saved-search';
import { SAVED_SEARCH_STATUSES } from './saved-search-options';

/** Everything the shared views, pages, stores and sources know about saved searches. */
export const SAVED_SEARCH_KIND = describeKind<SavedSearch>({
  name: 'saved-search',
  plural: 'saved-searches',
  label: 'Saved search',
  labelMany: 'Saved searches',
  icon: 'bookmark',
  title: 'name',
  sort: '-savedAt',
  search: ['name'],
  statuses: SAVED_SEARCH_STATUSES,
  look: { facts: ['savedAt', 'seenAt'], moment: 'savedAt' },
  fields: [
    {
      name: 'userId',
      label: 'Saved by',
      kind: 'reference',
      to: 'user',
      isOwner: true,
    },
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'query', label: 'What for', kind: 'text' },
    { name: 'savedAt', label: 'Saved', kind: 'date', system: true },
    { name: 'seenAt', label: 'Last looked', kind: 'date', asks: 'never' },
  ],
});
