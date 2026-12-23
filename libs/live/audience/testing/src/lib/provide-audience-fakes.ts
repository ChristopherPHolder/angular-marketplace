import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { LiveShow } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
  provideLiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { Question } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  provideQuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AudienceSeed {
  readonly liveShows?: readonly LiveShow[];
  readonly questions?: readonly Question[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAudienceFakes({ questions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LiveShowRepositoryFake).refuse(500)`.
 */
export function provideAudienceFakes(
  seed: AudienceSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideLiveShowRepositoryFake(),
    provideQuestionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LiveShowRepositoryFake).setLiveShows(
        seed.liveShows ?? liveShowMother.list(5),
      );
      inject(QuestionRepositoryFake).setQuestions(
        seed.questions ?? questionMother.list(5),
      );
    }),
  ]);
}
