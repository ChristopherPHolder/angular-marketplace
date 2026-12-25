import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';

/** Card payments taken back. */
@Service()
export class ChargebacksStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'treasury/chargebacks';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = ['decided', 'withdrawn'] as const;
  readonly payments = moreOf(PaymentLoader);
  readonly payment = oneOf(PaymentLoader);
}
