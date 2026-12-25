import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Experiment,
  ExperimentDraft,
} from '@marketplace/entities/experiment/model';
import {
  ExperimentLoader,
  ExperimentRepository,
} from '@marketplace/entities/experiment/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Trying two ways and keeping the better. */
@Service()
export class ABTestsStore extends KindStore<Experiment, ExperimentDraft> {
  protected readonly domain = 'personalization/a-b-tests';
  protected readonly loader = inject(ExperimentLoader);
  protected readonly repository = inject(ExperimentRepository);
  protected override readonly moves = [
    'running',
    'paused',
    'finished',
  ] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
