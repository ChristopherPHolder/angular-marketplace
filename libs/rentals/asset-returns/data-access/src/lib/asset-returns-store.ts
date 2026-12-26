import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Rental, RentalDraft } from '@marketplace/entities/rental/model';
import {
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** Checking assets back in and getting them ready. */
@Service()
export class AssetReturnsStore extends KindStore<Rental, RentalDraft> {
  protected readonly domain = 'rentals/asset-returns';
  protected readonly loader = inject(RentalLoader);
  protected readonly repository = inject(RentalRepository);
  protected override readonly moves = ['returned'] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}
