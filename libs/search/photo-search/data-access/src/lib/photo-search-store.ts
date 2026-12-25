import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { QueryStore } from '@marketplace/search/query/data-access';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** Searching with a picture. */
@Service()
export class PhotoSearchStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'search/photo-search';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly leavesTracesIn = [inject(QueryStore)];
  readonly mediaAssets = moreOf(MediaAssetLoader);
  readonly mediaAsset = oneOf(MediaAssetLoader);
}
