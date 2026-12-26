import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** What customers thought of the help. */
@Service()
export class SatisfactionStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'helpdesk/satisfaction';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
