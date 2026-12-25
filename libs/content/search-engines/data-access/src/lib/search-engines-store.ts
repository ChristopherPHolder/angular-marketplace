import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';

/** How the market is found from outside. */
@Service()
export class SearchEnginesStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'content/search-engines';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = ['published', 'archived'] as const;
}
