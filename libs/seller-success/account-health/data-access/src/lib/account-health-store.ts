import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Signs that a shop is in good standing. */
@Service()
export class AccountHealthStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'seller-success/account-health';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
