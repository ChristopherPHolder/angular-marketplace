import type { SearchResult } from '@marketplace/core/search/util';
import type { Listing } from '@marketplace/entities/listing/model';
import { SavedSearch, isNewIn } from '@marketplace/entities/saved-search/model';

const SHOWN = 6;

type Shown = Pick<Listing, 'id' | 'title' | 'publishedAt'> & {
  readonly picture?: Listing['pictures'][number];
};

/** What a search finds now. Only what a page shows, as it goes along with it. */
export interface Newest {
  readonly total: number;
  readonly shown: readonly Shown[];
  /** When those on its first page came, the newest first. */
  readonly cameAt: readonly string[];
}

export const newestOf = ({ total, items }: SearchResult<Listing>): Newest => ({
  total,
  cameAt: items.map(({ publishedAt }) => publishedAt),
  shown: items
    .slice(0, SHOWN)
    .map(({ id, title, publishedAt, pictures: [picture] }) => ({
      id,
      title,
      publishedAt,
      picture,
    })),
});

/** `3`, or `24+` when everything on the first page is new and there is more. */
export function countNew(
  search: Pick<SavedSearch, 'seenAt'>,
  { total, cameAt }: Newest,
): number | string {
  const count = cameAt.filter((moment) => isNewIn(search, moment)).length;
  return count && count === cameAt.length && total > count
    ? `${count}+`
    : count;
}
