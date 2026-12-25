import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';

/** Paying for reductions elsewhere, after our own. */
@Service()
export class OffsetsStore extends KindStore<Payment, PaymentDraft> {
  protected readonly domain = 'sustainability/offsets';
  protected readonly loader = inject(PaymentLoader);
  protected readonly repository = inject(PaymentRepository);
  protected override readonly moves = ['paid', 'cancelled'] as const;
  readonly certificates = moreOf(CertificateLoader);
  readonly certificate = oneOf(CertificateLoader);
}
