import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Asset } from '@marketplace/entities/asset/model';
import { AssetRepository } from './asset-repository';

/** Loads things to lend for a page, and follows what is asked for. */
@Service()
export class AssetLoader extends KindLoader<Asset> {
  protected readonly repository = inject(AssetRepository);
}
