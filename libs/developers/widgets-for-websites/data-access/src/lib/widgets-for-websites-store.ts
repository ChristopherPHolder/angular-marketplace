import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Showing what you sell on your own website. */
@Service()
export class WidgetsForWebsitesStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'developers/widgets-for-websites';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
