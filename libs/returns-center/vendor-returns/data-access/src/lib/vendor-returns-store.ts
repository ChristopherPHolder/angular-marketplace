import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Sending faulty goods back to who made them. */
@Service()
export class VendorReturnsStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'returns-center/vendor-returns';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = ['approved', 'blocked'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
