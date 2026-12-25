import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Seller,
  SellerDraft,
  SELLER_KIND,
} from '@marketplace/entities/seller/model';

/** The sellers of the current market, from our own backend. */
@Service()
export class SellerRepository extends KindRepository<Seller, SellerDraft> {
  readonly kind = SELLER_KIND;
}
