import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Question } from '@marketplace/entities/question/model';
import { QuestionRepository } from './question-repository';

/** Loads questions for a page, and follows what is asked for. */
@Service()
export class QuestionLoader extends KindLoader<Question> {
  protected readonly repository = inject(QuestionRepository);
}
