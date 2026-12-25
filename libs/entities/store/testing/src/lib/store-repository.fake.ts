import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { StoreRepository } from '@marketplace/entities/store/data-access';
import {
  Store,
  StoreDraft,
  STORE_KIND,
} from '@marketplace/entities/store/model';
import { storeMother } from './store.mother';

/** Keeps stores in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class StoreRepositoryFake extends KindRepositoryFake<Store, StoreDraft> {
  readonly kind = STORE_KIND;
  protected readonly mother = storeMother;
}

export function provideStoreRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    StoreRepositoryFake,
    { provide: StoreRepository, useExisting: StoreRepositoryFake },
  ]);
}
