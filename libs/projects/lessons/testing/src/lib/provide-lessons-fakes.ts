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
import { Project } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
  provideProjectRepositoryFake,
} from '@marketplace/entities/project/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LessonsSeed {
  readonly articles?: readonly Article[];
  readonly projects?: readonly Project[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLessonsFakes({ articles: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ArticleRepositoryFake).refuse(500)`.
 */
export function provideLessonsFakes(
  seed: LessonsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['projects.lessons.view', 'projects.lessons.manage'],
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
    provideProjectRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ArticleRepositoryFake).setArticles(
        seed.articles ?? articleMother.list(5),
      );
      inject(ProjectRepositoryFake).setProjects(
        seed.projects ?? projectMother.list(5),
      );
    }),
  ]);
}
