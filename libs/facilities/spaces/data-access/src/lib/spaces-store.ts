import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Asset, AssetDraft } from '@marketplace/entities/asset/model';
import {
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import { BookingLoader } from '@marketplace/entities/booking/data-access';

/** Rooms people can book and use. */
@Service()
export class SpacesStore extends KindStore<Asset, AssetDraft> {
  protected readonly domain = 'facilities/spaces';
  protected readonly loader = inject(AssetLoader);
  protected readonly repository = inject(AssetRepository);
  protected override readonly moves = [
    'available',
    'workshop',
    'retired',
  ] as const;
  readonly bookings = moreOf(BookingLoader);
  readonly booking = oneOf(BookingLoader);
}
