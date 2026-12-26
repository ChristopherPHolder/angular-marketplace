import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';

/** The same text in every language of the market. */
@Service()
export class TranslationDeskStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'content/translation-desk';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = ['published'] as const;
}
