import { pageKey } from '@marketplace/core/page-state/util';

/** Pictures beside each other, or one below the other with more words. */
export type ResultLook = 'grid' | 'list';

/** How somebody wants to see results. It stays in the address, so that a link shows the same. */
export const RESULT_LOOK = pageKey<ResultLook>('result-look', {
  address: {
    write: (look) => ({ look }),
    read: ({ look }) => (look === 'grid' || look === 'list' ? look : undefined),
  },
});
