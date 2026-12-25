import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Asking the market what it can do, before asking what it costs. */
@Service()
export class RequestsForInformationStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'sourcing/requests-for-information';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed'] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
