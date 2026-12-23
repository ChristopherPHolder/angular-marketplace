import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  RewardCard,
  RewardHighlight,
  RewardInspector,
  RewardLabel,
  RewardTitlePipe,
} from '@marketplace/entities/reward/ui';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';
import { GiftProgramPageFacts } from '../gift-program-page-facts/gift-program-page-facts';
import { GiftProgramPageStory } from '../gift-program-page-story/gift-program-page-story';

/** Budget, choice on offer and who received. */
@Component({
  selector: 'rewards-gift-program-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    GiftProgramPageFacts,
    GiftProgramPageStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    RewardCard,
    RewardHighlight,
    RewardInspector,
    RewardLabel,
    RewardTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './gift-program-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class GiftProgramPage {
  private readonly store = inject(GiftProgramsStore);

  protected readonly id = injectRouteId();
  protected readonly reward = this.store.reward(this.id);
  private readonly around = this.store.rewards(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const reward = this.reward.hasValue() ? this.reward.value() : undefined;
      return {
        title: reward ? rewardTitle(reward) : 'Gift program',
        description: reward?.description,
        isPrivate: true,
      };
    });
  }
}
