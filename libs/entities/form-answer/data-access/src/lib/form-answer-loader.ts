import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { FormAnswer } from '@marketplace/entities/form-answer/model';
import { FormAnswerRepository } from './form-answer-repository';

/** Loads answers for a page, and follows what is asked for. */
@Service()
export class FormAnswerLoader extends KindLoader<FormAnswer> {
  protected readonly repository = inject(FormAnswerRepository);
}
