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
import { Question } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  provideQuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ExpertsSeed {
  readonly questions?: readonly Question[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideExpertsFakes({ questions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(QuestionRepositoryFake).refuse(500)`.
 */
export function provideExpertsFakes(
  seed: ExpertsSeed = {},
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
    provideQuestionRepositoryFake(),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(QuestionRepositoryFake).setQuestions(
        seed.questions ?? questionMother.list(5),
      );
    }),
  ]);
}
