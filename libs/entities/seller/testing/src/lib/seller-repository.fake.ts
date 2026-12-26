import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import {
  Seller,
  SellerDraft,
  SELLER_KIND,
} from '@marketplace/entities/seller/model';
import { sellerMother } from './seller.mother';

/** Keeps sellers in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class SellerRepositoryFake extends KindRepositoryFake<
  Seller,
  SellerDraft
> {
  readonly kind = SELLER_KIND;
  protected readonly mother = sellerMother;
}

export function provideSellerRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SellerRepositoryFake,
    { provide: SellerRepository, useExisting: SellerRepositoryFake },
  ]);
}
