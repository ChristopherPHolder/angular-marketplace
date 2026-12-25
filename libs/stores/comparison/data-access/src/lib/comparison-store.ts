import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** Which stores do well. */
@Service()
export class ComparisonStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'stores/comparison';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(DirectoryStore)];
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
