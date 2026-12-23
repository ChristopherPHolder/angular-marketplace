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
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ApprovalsSeed {
  readonly articles?: readonly Article[];
  readonly tasks?: readonly Task[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideApprovalsFakes({ articles: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ArticleRepositoryFake).refuse(500)`.
 */
export function provideApprovalsFakes(
  seed: ApprovalsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['content.approvals.view', 'content.approvals.manage'],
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
    provideTaskRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ArticleRepositoryFake).setArticles(
        seed.articles ?? articleMother.list(5),
      );
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
    }),
  ]);
}
