import {
  EnvironmentProviders,
  Provider,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import {
  RecordHistoriesFake,
  provideRecordHistoriesFake,
} from '@marketplace/core/activity/testing';
import { RecordEntry } from '@marketplace/core/activity/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideMediaChoiceFake } from '@marketplace/core/media/testing';
import { Picture } from '@marketplace/core/media/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import {
  provideWidgetChoiceFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { Article } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';

export interface ArticleSeed {
  readonly articles?: readonly Article[];
  /** What happened to `demo:1`, the latest first. */
  readonly history?: readonly RecordEntry[];
  /** What this market has besides articles, such as `content/approvals`. */
  readonly modules?: readonly string[];
  readonly permissions?: readonly string[];
}

/** What somebody gets from the media library in a test. */
export const CHOSEN_PICTURE: Picture = {
  src: '/pier.jpg',
  alt: 'The pier',
  width: 1200,
  height: 800,
};

/** A guide nobody has published yet, unless a test says otherwise. */
export function article(changes: Partial<Article> = {}): Article {
  return articleMother.build({
    id: 'demo:1',
    kind: 'guide',
    status: 'draft',
    stage: 'writing',
    title: 'Winter tyres',
    slug: 'winter-tyres',
    summary: 'When to put them on.',
    body: [{ id: 'b1', kind: 'heading', title: 'In October', level: 2 }],
    picture: undefined,
    topic: 'Care',
    tags: [],
    language: 'en',
    changes: undefined,
    translations: [],
    customerName: undefined,
    keyword: undefined,
    searchTitle: undefined,
    searchDescription: undefined,
    publishAt: undefined,
    ...changes,
  });
}

/** Somebody who writes for a market whose articles live in memory. */
export function provideArticleFakes(
  seed: ArticleSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({
      market: 'wheels',
      name: 'Wheels',
      language: 'en-GB',
      modules: [...(seed.modules ?? [])],
    }),
    provideSignedInUser({
      id: 'demo:7',
      name: 'Edda Editor',
      permissions: seed.permissions ?? [
        'content.articles.view',
        'content.articles.manage',
      ],
    }),
    provideRecordHistoriesFake(),
    provideMediaChoiceFake(CHOSEN_PICTURE),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideWidgetChoiceFake(),
    {
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideArticleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ArticleRepositoryFake).setArticles(seed.articles ?? [article()]);
      inject(RecordHistoriesFake).setEntries(
        { entities: 'articles', id: 'demo:1' },
        seed.history ?? [],
      );
    }),
  ]);
}

/** For a page that reads `:id` from its address. */
export function provideRouteId(id: string): Provider {
  return {
    provide: ActivatedRoute,
    useValue: {
      paramMap: of(convertToParamMap({ id })),
      queryParamMap: of(convertToParamMap({})),
    },
  };
}
