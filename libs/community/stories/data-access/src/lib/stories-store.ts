import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';
import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';
import { MembersStore } from '@marketplace/community/members/data-access';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** What people made of what they bought. */
@Service()
export class StoriesStore extends KindStore<Guide, GuideDraft> {
  protected readonly domain = 'community/stories';
  protected readonly loader = inject(GuideLoader);
  protected readonly repository = inject(GuideRepository);
  protected override readonly leavesTracesIn = [inject(MembersStore)];
  readonly mediaAssets = moreOf(MediaAssetLoader);
  readonly mediaAsset = oneOf(MediaAssetLoader);
}
