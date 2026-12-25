import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';

/** What buyers ask before they buy. */
@Service()
export class QuestionsStore extends KindStore<Question, QuestionDraft> {
  protected readonly domain = 'listing/questions';
  protected readonly loader = inject(QuestionLoader);
  protected readonly repository = inject(QuestionRepository);
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'question.asked',
      text: 'New question: {what}',
      value: 'text',
    },
  ] as const;
}
