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
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { RewardPartnerPageFacts } from '../reward-partner-page-facts/reward-partner-page-facts';
import { RewardPartnerPageStory } from '../reward-partner-page-story/reward-partner-page-story';

/** Terms, exchange rate and traffic in both directions. */
@Component({
  selector: 'rewards-reward-partner-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    RewardCard,
    RewardHighlight,
    RewardInspector,
    RewardLabel,
    RewardPartnerPageFacts,
    RewardPartnerPageStory,
    RewardTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './reward-partner-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RewardPartnerPage {
  private readonly store = inject(PartnerRewardsStore);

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
        title: reward ? rewardTitle(reward) : 'Reward partner',
        description: reward?.description,
        isPrivate: true,
      };
    });
  }
}
