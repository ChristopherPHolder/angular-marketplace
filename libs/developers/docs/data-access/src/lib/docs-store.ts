import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';

/** How to build on the market. */
@Service()
export class DocsStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'developers/docs';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
}
