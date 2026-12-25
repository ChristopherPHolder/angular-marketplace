import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';

/** When what gets published. */
@Service()
export class CalendarStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'content/calendar';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = ['scheduled', 'published'] as const;
}
