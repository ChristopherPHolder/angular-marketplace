import { daysFromStart, motherOf, pick } from '@marketplace/core/kinds/testing';
import type { SavedSearch } from '@marketplace/entities/saved-search/model';

/** Believable saved searches, the same every time. In a list every one is different. */
export const savedSearchMother = motherOf<SavedSearch>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['watching', 'quiet'] as const, n),
  userId: 'demo:1',
  name: pick(['Oak table', 'Running shoes', 'Loft'], n),
  query: pick(['q=oak+table', 'f.price=..200&q=running+shoes', 'q=loft'], n),
  savedAt: daysFromStart(-20 - n),
  seenAt: daysFromStart(-2 - n),
}));
