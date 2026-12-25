import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What selling costs. */
@Service()
export class PlansStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'selling/plans';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  protected override readonly always = { side: 'selling' } as const;
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);
}
