import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Question,
  QuestionDraft,
  QUESTION_KIND,
} from '@marketplace/entities/question/model';

/** The questions of the current market, from our own backend. */
@Service()
export class QuestionRepository extends KindRepository<
  Question,
  QuestionDraft
> {
  readonly kind = QUESTION_KIND;
}
