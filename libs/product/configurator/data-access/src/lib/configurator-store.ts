import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Putting something together from parts. */
@Service()
export class ConfiguratorStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'product/configurator';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
