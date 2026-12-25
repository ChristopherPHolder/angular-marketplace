import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';

/** What others did with the market. */
@Service()
export class CustomersStoriesStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'company-site/customers-stories';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
}
