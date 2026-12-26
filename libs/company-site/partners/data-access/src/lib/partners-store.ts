import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';

/** Companies that help you sell. */
@Service()
export class PartnersStore extends KindStore<Partner, PartnerDraft> {
  protected readonly domain = 'company-site/partners';
  protected readonly loader = inject(PartnerLoader);
  protected readonly repository = inject(PartnerRepository);
}
