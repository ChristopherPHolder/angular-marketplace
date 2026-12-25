import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';

/** Getting money back for lost or broken parcels. */
@Service()
export class CarrierClaimsStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'shipping-desk/carrier-claims';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = ['decided', 'withdrawn'] as const;
  readonly carriers = moreOf(CarrierLoader);
  readonly carrier = oneOf(CarrierLoader);
}
