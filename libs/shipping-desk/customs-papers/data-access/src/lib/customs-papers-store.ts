import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Papers that let parcels cross borders. */
@Service()
export class CustomsPapersStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'shipping-desk/customs-papers';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'archived'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
