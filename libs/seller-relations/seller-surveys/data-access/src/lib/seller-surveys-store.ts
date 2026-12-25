import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** What sellers think, asked regularly. */
@Service()
export class SellerSurveysStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'seller-relations/seller-surveys';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
