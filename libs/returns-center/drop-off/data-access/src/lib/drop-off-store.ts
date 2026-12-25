import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Store, StoreDraft } from '@marketplace/entities/store/model';
import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import { AddressLoader } from '@marketplace/entities/address/data-access';

/** Places where buyers hand returns in. */
@Service()
export class DropOffStore extends KindStore<Store, StoreDraft> {
  protected readonly domain = 'returns-center/drop-off';
  protected readonly loader = inject(StoreLoader);
  protected readonly repository = inject(StoreRepository);
  protected override readonly moves = ['open', 'on-a-break', 'closed'] as const;
  readonly addresses = moreOf(AddressLoader);
  readonly address = oneOf(AddressLoader);
}
