import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Asking suppliers for their figures. */
@Service()
export class SupplierFootprintStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'sustainability/supplier-footprint';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
