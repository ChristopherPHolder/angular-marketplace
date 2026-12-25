import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { FormsStore } from '@marketplace/content/forms/data-access';

/** Asking people what they think. */
@Service()
export class SurveysStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'content/surveys';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(FormsStore)];
}
