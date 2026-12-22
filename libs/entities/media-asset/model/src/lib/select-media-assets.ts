import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { MediaAsset } from './media-asset';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_MEDIA_ASSET_SORT = '-uploadedAt';

/** The words one is found by. */
export function mediaAssetWords(mediaAsset: MediaAsset): string {
  return [
    mediaAsset.name,
    mediaAsset.alt,
    mediaAsset.folder,
    ...mediaAsset.tags,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectMediaAssets(
  mediaAssets: readonly MediaAsset[],
  {
    text = '',
    sort = STANDARD_MEDIA_ASSET_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<MediaAsset> {
  const { items, total } = searchWithin(
    mediaAssets,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    {
      text: mediaAssetWords,
      values: (mediaAsset) => ({ ...mediaAsset }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
