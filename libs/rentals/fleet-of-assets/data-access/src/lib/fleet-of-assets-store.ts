import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Asset, AssetDraft } from '@marketplace/entities/asset/model';
import {
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** The things that can be rented, and how busy they are. */
@Service()
export class FleetOfAssetsStore extends KindStore<Asset, AssetDraft> {
  protected readonly domain = 'rentals/fleet-of-assets';
  protected readonly loader = inject(AssetLoader);
  protected readonly repository = inject(AssetRepository);
  protected override readonly moves = [
    'available',
    'workshop',
    'retired',
  ] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
