import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  FormAnswer,
  FormAnswerDraft,
  FORM_ANSWER_KIND,
} from '@marketplace/entities/form-answer/model';

/** The answers of the current market, from our own backend. */
@Service()
export class FormAnswerRepository extends KindRepository<
  FormAnswer,
  FormAnswerDraft
> {
  readonly kind = FORM_ANSWER_KIND;
}
