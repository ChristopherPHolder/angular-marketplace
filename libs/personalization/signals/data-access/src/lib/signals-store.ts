import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** What behaviour tells us. */
@Service()
export class SignalsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'personalization/signals';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
