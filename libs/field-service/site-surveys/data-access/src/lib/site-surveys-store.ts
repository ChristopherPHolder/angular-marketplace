import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { AddressLoader } from '@marketplace/entities/address/data-access';

/** Looking at a place before the work. */
@Service()
export class SiteSurveysStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'field-service/site-surveys';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  readonly addresses = moreOf(AddressLoader);
  readonly address = oneOf(AddressLoader);
}
