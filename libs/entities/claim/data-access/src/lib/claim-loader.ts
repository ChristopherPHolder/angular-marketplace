import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Claim } from '@marketplace/entities/claim/model';
import { ClaimRepository } from './claim-repository';

/** Loads claims for a page, and follows what is asked for. */
@Service()
export class ClaimLoader extends KindLoader<Claim> {
  protected readonly repository = inject(ClaimRepository);
}
