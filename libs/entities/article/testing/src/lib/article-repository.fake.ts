import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  Article,
  ArticleDraft,
  ARTICLE_KIND,
} from '@marketplace/entities/article/model';
import { articleMother } from './article.mother';

/** Keeps articles in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ArticleRepositoryFake extends KindRepositoryFake<
  Article,
  ArticleDraft
> {
  readonly kind = ARTICLE_KIND;
  protected readonly mother = articleMother;
}

export function provideArticleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ArticleRepositoryFake,
    { provide: ArticleRepository, useExisting: ArticleRepositoryFake },
  ]);
}
