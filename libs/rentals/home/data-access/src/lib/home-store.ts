import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Rental, RentalDraft } from '@marketplace/entities/rental/model';
import {
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** Everything that is rented out, from the request to the return. */
@Service()
export class HomeStore extends KindStore<Rental, RentalDraft> {
  protected readonly domain = 'rentals/home';
  protected readonly loader = inject(RentalLoader);
  protected readonly repository = inject(RentalRepository);
  protected override readonly moves = ['cancelled', 'returned'] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}
