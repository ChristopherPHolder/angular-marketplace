import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Reward,
  RewardStatus,
  rewardTitle,
} from '@marketplace/entities/reward/model';
import {
  RewardCard,
  RewardHighlight,
  RewardInspector,
  RewardLabel,
  RewardTitlePipe,
} from '@marketplace/entities/reward/ui';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import { RewardDetailPageFacts } from '../reward-detail-page-facts/reward-detail-page-facts';
import { RewardDetailPageStory } from '../reward-detail-page-story/reward-detail-page-story';

/** What it costs in points, how many are left and who took it. */
@Component({
  selector: 'rewards-reward-detail-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    RewardCard,
    RewardDetailPageFacts,
    RewardDetailPageStory,
    RewardHighlight,
    RewardInspector,
    RewardLabel,
    RewardTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './reward-detail-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RewardDetailPage {
  private readonly store = inject(CatalogOfRewardsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('rewards.catalog-of-rewards.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly reward = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.reward.hasValue() &&
    this.permissions.can('rewards.catalog-of-rewards.manage')
      ? this.store.steps(this.reward.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const reward = this.reward.hasValue() ? this.reward.value() : undefined;
      return {
        title: reward ? rewardTitle(reward) : 'Reward detail',
        description: reward?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: RewardStatus): Promise<void> {
    const reward = this.reward.value();
    if (!reward) return;
    await this.moving.run(async () =>
      this.reward.set(await this.store.move(reward, status)),
    );
  }
  protected async save(changes: Partial<Reward>): Promise<void> {
    const reward = this.reward.value();
    if (!reward) return;
    await this.saving.run(async () =>
      this.reward.set(await this.store.change(reward.id, changes)),
    );
  }
}
