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
): ListAddress<'kind' | 'topic'> {
  return injectListAddress({
    sort: '-publishedAt',
    filters: ['kind', 'topic'],
    always: { status: 'published' },
    pageSize,
  });
}
