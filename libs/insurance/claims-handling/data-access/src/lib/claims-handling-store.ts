import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { CoverLoader } from '@marketplace/entities/cover/data-access';

/** Losses reported, and what we pay. */
@Service()
export class ClaimsHandlingStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'insurance/claims-handling';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = [
    'decided',
    'withdrawn',
    'escalated',
  ] as const;
  readonly covers = moreOf(CoverLoader);
  readonly cover = oneOf(CoverLoader);
}
