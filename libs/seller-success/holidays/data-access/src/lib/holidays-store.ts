import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Time off without unhappy buyers. */
@Service()
export class HolidaysStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'seller-success/holidays';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  protected override readonly moves = ['active', 'away'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
