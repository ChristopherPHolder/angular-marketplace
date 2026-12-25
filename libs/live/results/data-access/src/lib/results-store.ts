import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { LiveShowLoader } from '@marketplace/entities/live-show/data-access';

/** How shows sell. */
@Service()
export class ResultsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'live/results';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly liveShows = moreOf(LiveShowLoader);
  readonly liveShow = oneOf(LiveShowLoader);
}
