import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Nothing goes out without a second pair of eyes. */
@Service()
export class ApprovalsStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'content/approvals';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
