import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Seller } from '@marketplace/entities/seller/model';
import { SellerRepository } from './seller-repository';

/** Loads sellers for a page, and follows what is asked for. */
@Service()
export class SellerLoader extends KindLoader<Seller> {
  protected readonly repository = inject(SellerRepository);
}
