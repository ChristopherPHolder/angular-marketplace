import { readSearch, writtenSearch } from '@marketplace/core/search/util';
import type { SavedSearch } from './saved-search';

/** Whether something came since somebody last looked. */
export const isNewIn = (
  { seenAt }: Pick<SavedSearch, 'seenAt'>,
  publishedAt: string,
): boolean => Date.parse(publishedAt) > Date.parse(seenAt);

/** Why this can’t be kept. */
export function savedSearchProblem({
  query,
}: Pick<SavedSearch, 'query'>): string | undefined {
  return writtenSearch(readSearch(query))
    ? undefined
    : 'Say what you are looking for first';
}
