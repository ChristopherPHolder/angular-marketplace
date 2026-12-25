import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Partner,
  PartnerDraft,
  PARTNER_KIND,
} from '@marketplace/entities/partner/model';

/** The partners of the current market, from our own backend. */
@Service()
export class PartnerRepository extends KindRepository<Partner, PartnerDraft> {
  readonly kind = PARTNER_KIND;
}
