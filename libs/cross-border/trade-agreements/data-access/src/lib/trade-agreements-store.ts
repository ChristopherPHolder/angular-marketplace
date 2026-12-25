import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Proof of origin, and the lower duty it earns. */
@Service()
export class TradeAgreementsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'cross-border/trade-agreements';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'expired'] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
