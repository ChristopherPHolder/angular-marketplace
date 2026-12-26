import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** Power, heat and water, read and compared. */
@Service()
export class EnergyStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'facilities/energy';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
