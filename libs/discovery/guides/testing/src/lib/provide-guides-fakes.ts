import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Comment } from '@marketplace/entities/comment/model';
import {
  CommentRepositoryFake,
  provideCommentRepositoryFake,
} from '@marketplace/entities/comment/testing';
import { Guide } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
  provideGuideRepositoryFake,
} from '@marketplace/entities/guide/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface GuidesSeed {
  readonly guides?: readonly Guide[];
  /** None, unless a test is about them. */
  readonly comments?: readonly Comment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideGuidesFakes({ guides: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(GuideRepositoryFake).refuse(500)`.
 */
export function provideGuidesFakes(
  seed: GuidesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideApiClientFake(),
    provideActionsFake(),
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
    provideGuideRepositoryFake(),
    provideCommentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(GuideRepositoryFake).setGuides(seed.guides ?? guideMother.list(5));
      inject(CommentRepositoryFake).setComments(seed.comments ?? []);
    }),
  ]);
}
