import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Article } from '@marketplace/entities/article/model';
import { ArticleRepository } from './article-repository';

/** Loads articles for a page, and follows what is asked for. */
@Service()
export class ArticleLoader extends KindLoader<Article> {
  protected readonly repository = inject(ArticleRepository);
}
