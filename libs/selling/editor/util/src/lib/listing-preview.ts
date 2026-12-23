import type { Listing } from '@marketplace/entities/listing/model';
import { EditorValues, toListingDraft } from './editor-values';

/** The listing as buyers would get it, before there is one. */
export function previewOf(
  values: EditorValues,
  about: {
    readonly sellerName: string;
    readonly categoryName: string;
    readonly currency: string;
    readonly now: string;
  },
): Listing {
  return {
    ...toListingDraft(values, { sellerId: '', currency: about.currency }),
    id: '',
    status: 'draft',
    sellerName: about.sellerName,
    categoryName: about.categoryName,
    reviews: 0,
    views: 0,
    favorites: 0,
    bids: 0,
    sponsored: false,
    publishedAt: about.now,
  };
}
