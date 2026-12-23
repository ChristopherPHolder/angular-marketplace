import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Article } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { Case } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface KnowledgeSeed {
  readonly articles?: readonly Article[];
  readonly cases?: readonly Case[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideKnowledgeFakes({ articles: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ArticleRepositoryFake).refuse(500)`.
 */
export function provideKnowledgeFakes(
  seed: KnowledgeSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['helpdesk.knowledge.view', 'helpdesk.knowledge.manage'],
    }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideArticleRepositoryFake(),
    provideCaseRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ArticleRepositoryFake).setArticles(
        seed.articles ?? articleMother.list(5),
      );
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
    }),
  ]);
}
