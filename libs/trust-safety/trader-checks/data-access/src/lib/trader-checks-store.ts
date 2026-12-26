import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';

/** Proof that professional sellers are who they say. */
@Service()
export class TraderChecksStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'trust-safety/trader-checks';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  readonly certificates = moreOf(CertificateLoader);
  readonly certificate = oneOf(CertificateLoader);
}
