import {
  ListAddress,
  injectListAddress,
} from '@marketplace/core/navigation/data-access';

/**
 * What somebody looks for among the published guides, out of the address:
 * `?q=engine&topic=Buying`. Everything on a page that asks sees the same.
 */
export function injectGuideAddress(
  pageSize = 24,
): ListAddress<'kind' | 'topic' | 'tags'> {
  return injectListAddress({
    sort: '-publishedAt',
    filters: ['kind', 'topic', 'tags'],
    always: { status: 'published' },
    pageSize,
  });
}
