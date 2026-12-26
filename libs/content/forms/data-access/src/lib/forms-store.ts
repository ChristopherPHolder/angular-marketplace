import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { FormAnswerLoader } from '@marketplace/entities/form-answer/data-access';

/** Questions people fill in, and what they answered. */
@Service()
export class FormsStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'content/forms';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  readonly formAnswers = moreOf(FormAnswerLoader);
  readonly formAnswer = oneOf(FormAnswerLoader);
}
