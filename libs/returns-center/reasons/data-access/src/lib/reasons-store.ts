import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Why people send things back. */
@Service()
export class ReasonsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'returns-center/reasons';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
