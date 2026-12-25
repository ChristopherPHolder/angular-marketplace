import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Contracts with suppliers. */
@Service()
export class AgreementsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'purchasing/agreements';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['final', 'expired', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(SuppliersStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
