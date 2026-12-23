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
import { FormAnswer } from '@marketplace/entities/form-answer/model';
import {
  FormAnswerRepositoryFake,
  formAnswerMother,
  provideFormAnswerRepositoryFake,
} from '@marketplace/entities/form-answer/testing';
import { Form } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  formMother,
  provideFormRepositoryFake,
} from '@marketplace/entities/form/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface FormsSeed {
  readonly forms?: readonly Form[];
  readonly formAnswers?: readonly FormAnswer[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideFormsFakes({ forms: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(FormRepositoryFake).refuse(500)`.
 */
export function provideFormsFakes(seed: FormsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['content.forms.view', 'content.forms.manage'],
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
    provideFormRepositoryFake(),
    provideFormAnswerRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(FormRepositoryFake).setForms(seed.forms ?? formMother.list(5));
      inject(FormAnswerRepositoryFake).setFormAnswers(
        seed.formAnswers ?? formAnswerMother.list(5),
      );
    }),
  ]);
}
