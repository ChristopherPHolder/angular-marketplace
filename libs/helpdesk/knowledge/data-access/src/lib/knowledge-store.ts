import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** Help texts customers can read themselves. */
@Service()
export class KnowledgeStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'helpdesk/knowledge';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = [
    'published',
    'archived',
    'draft',
  ] as const;
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);
}
