import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Asset } from './asset';

/** From the start, unless asked otherwise. */
export const STANDARD_ASSET_SORT = 'name';

/** The words one is found by. */
export function assetWords(asset: Asset): string {
  return [asset.name, asset.tag, asset.storeName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectAssets(
  assets: readonly Asset[],
  {
    text = '',
    sort = STANDARD_ASSET_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Asset> {
  const { items, total } = searchWithin(
    assets,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: assetWords, values: (asset) => ({ ...asset }), pageSize },
  );
  return { items, total, page, pageSize };
}
