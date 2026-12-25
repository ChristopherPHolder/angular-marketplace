import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';

/** Checking suppliers before money goes to them. */
@Service()
export class QualificationStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'sourcing/qualification';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = [
    'approved',
    'paused',
    'blocked',
  ] as const;
  readonly certificates = moreOf(CertificateLoader);
  readonly certificate = oneOf(CertificateLoader);
}
