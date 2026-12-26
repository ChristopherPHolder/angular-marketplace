import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  PriceList,
  PriceListDraft,
} from '@marketplace/entities/price-list/model';
import {
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Price changes planned, approved and applied. */
@Service()
export class PriceChangesStore extends KindStore<PriceList, PriceListDraft> {
  protected readonly domain = 'contract-pricing/price-changes';
  protected readonly loader = inject(PriceListLoader);
  protected readonly repository = inject(PriceListRepository);
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
