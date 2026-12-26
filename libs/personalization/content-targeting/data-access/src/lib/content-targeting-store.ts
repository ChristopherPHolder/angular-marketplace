import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Articles and blocks chosen for an audience. */
@Service()
export class ContentTargetingStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'personalization/content-targeting';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = [
    'scheduled',
    'published',
    'archived',
  ] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
