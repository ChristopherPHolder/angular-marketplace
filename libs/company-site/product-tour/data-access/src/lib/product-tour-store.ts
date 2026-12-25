import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';

/** Showing what the market can do. */
@Service()
export class ProductTourStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'company-site/product-tour';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
}
