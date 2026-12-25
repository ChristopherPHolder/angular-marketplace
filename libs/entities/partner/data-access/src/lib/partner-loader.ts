import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Partner } from '@marketplace/entities/partner/model';
import { PartnerRepository } from './partner-repository';

/** Loads partners for a page, and follows what is asked for. */
@Service()
export class PartnerLoader extends KindLoader<Partner> {
  protected readonly repository = inject(PartnerRepository);
}
