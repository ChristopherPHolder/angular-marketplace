import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Asset,
  AssetDraft,
  ASSET_KIND,
} from '@marketplace/entities/asset/model';

/** The things to lend of the current market, from our own backend. */
@Service()
export class AssetRepository extends KindRepository<Asset, AssetDraft> {
  readonly kind = ASSET_KIND;
}
