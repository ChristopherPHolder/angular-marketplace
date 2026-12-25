import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Asset, AssetDraft } from '@marketplace/entities/asset/model';
import {
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Who can open which door. */
@Service()
export class KeysAndBadgesStore extends KindStore<Asset, AssetDraft> {
  protected readonly domain = 'facilities/keys-and-badges';
  protected readonly loader = inject(AssetLoader);
  protected readonly repository = inject(AssetRepository);
  protected override readonly moves = ['available', 'retired'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
