import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** Damage found, what it costs, and who pays. */
@Service()
export class DamageStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'rentals/damage';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = [
    'decided',
    'withdrawn',
    'waiting-for-buyer',
  ] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}
