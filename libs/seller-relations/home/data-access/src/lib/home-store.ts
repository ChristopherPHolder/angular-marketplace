import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { PartnerLoader } from '@marketplace/entities/partner/data-access';

/** The sellers each manager looks after. */
@Service()
export class HomeStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'seller-relations/home';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  protected override readonly moves = ['active', 'blocked', 'away'] as const;
  readonly partners = moreOf(PartnerLoader);
  readonly partner = oneOf(PartnerLoader);
}
