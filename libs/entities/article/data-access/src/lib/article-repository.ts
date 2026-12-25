import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Article,
  ArticleDraft,
  ARTICLE_KIND,
} from '@marketplace/entities/article/model';

/** The articles of the current market, from our own backend. */
@Service()
export class ArticleRepository extends KindRepository<Article, ArticleDraft> {
  readonly kind = ARTICLE_KIND;
}
