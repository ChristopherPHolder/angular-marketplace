import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Store,
  StoreDraft,
  STORE_KIND,
} from '@marketplace/entities/store/model';

/** The stores of the current market, from our own backend. */
@Service()
export class StoreRepository extends KindRepository<Store, StoreDraft> {
  readonly kind = STORE_KIND;
}
