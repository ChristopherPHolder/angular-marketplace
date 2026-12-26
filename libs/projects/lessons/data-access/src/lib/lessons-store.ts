import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';
import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** What teams learned, kept for the next one. */
@Service()
export class LessonsStore extends KindStore<Article, ArticleDraft> {
  protected readonly domain = 'projects/lessons';
  protected readonly loader = inject(ArticleLoader);
  protected readonly repository = inject(ArticleRepository);
  protected override readonly moves = [
    'published',
    'draft',
    'archived',
  ] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
