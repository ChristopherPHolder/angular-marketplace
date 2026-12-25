import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import { PartnersStore } from '@marketplace/marketing/partners/data-access';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** People who make pictures and videos about what is sold here. */
@Service()
export class CreatorsStore extends KindStore<Partner, PartnerDraft> {
  protected readonly domain = 'marketing/creators';
  protected readonly loader = inject(PartnerLoader);
  protected readonly repository = inject(PartnerRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  protected override readonly leavesTracesIn = [inject(PartnersStore)];
  readonly mediaAssets = moreOf(MediaAssetLoader);
  readonly mediaAsset = oneOf(MediaAssetLoader);
}
