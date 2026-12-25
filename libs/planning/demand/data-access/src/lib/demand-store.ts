import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** What we expect to sell. */
@Service()
export class DemandStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'planning/demand';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
