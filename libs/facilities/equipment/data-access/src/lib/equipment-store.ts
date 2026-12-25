import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Asset, AssetDraft } from '@marketplace/entities/asset/model';
import {
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';

/** What the buildings run on. */
@Service()
export class EquipmentStore extends KindStore<Asset, AssetDraft> {
  protected readonly domain = 'facilities/equipment';
  protected readonly loader = inject(AssetLoader);
  protected readonly repository = inject(AssetRepository);
  protected override readonly moves = [
    'available',
    'workshop',
    'retired',
  ] as const;
}
