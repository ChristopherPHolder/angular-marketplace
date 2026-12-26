import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { QuestionRepository } from '@marketplace/entities/question/data-access';
import {
  Question,
  QuestionDraft,
  QUESTION_KIND,
} from '@marketplace/entities/question/model';
import { questionMother } from './question.mother';

/** Keeps questions in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class QuestionRepositoryFake extends KindRepositoryFake<
  Question,
  QuestionDraft
> {
  readonly kind = QUESTION_KIND;
  protected readonly mother = questionMother;
}

export function provideQuestionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    QuestionRepositoryFake,
    { provide: QuestionRepository, useExisting: QuestionRepositoryFake },
  ]);
}
