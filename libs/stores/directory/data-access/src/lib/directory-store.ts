import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Store, StoreDraft } from '@marketplace/entities/store/model';
import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';

/** Your stores. */
@Service()
export class DirectoryStore extends KindStore<Store, StoreDraft> {
  protected readonly domain = 'stores/directory';
  protected readonly loader = inject(StoreLoader);
  protected readonly repository = inject(StoreRepository);
  protected override readonly moves = ['on-a-break', 'open', 'closed'] as const;
}
