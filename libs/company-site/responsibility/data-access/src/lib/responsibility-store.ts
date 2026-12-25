import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { ArticleLoader } from '@marketplace/entities/article/data-access';

/** What the company does about its mark on the world. */
@Service()
export class ResponsibilityStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'company-site/responsibility';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly articles = moreOf(ArticleLoader);
  readonly article = oneOf(ArticleLoader);
}
