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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MarketingCampaign,
  MarketingCampaignStatus,
  marketingCampaignTitle,
} from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignCard,
  MarketingCampaignHighlight,
  MarketingCampaignInspector,
  MarketingCampaignLabel,
  MarketingCampaignTitlePipe,
} from '@marketplace/entities/marketing-campaign/ui';
import { ContestsStore } from '@marketplace/marketing/contests/data-access';
import { ContestPageFacts } from '../contest-page-facts/contest-page-facts';
import { ContestPageStory } from '../contest-page-story/contest-page-story';

/** What can be won, and until when. */
@Component({
  selector: 'marketing-contest-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ContestPageFacts,
    ContestPageStory,
    Each,
    LoadFailure,
    LoadingState,
    MarketingCampaignCard,
    MarketingCampaignHighlight,
    MarketingCampaignInspector,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './contest-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ContestPage {
  private readonly store = inject(ContestsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('marketing.contests.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly marketingCampaign = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const marketingCampaign = this.marketingCampaign.hasValue()
      ? this.marketingCampaign.value()
      : undefined;
    return [
      { label: 'Starts', at: marketingCampaign?.startsAt },
      { label: 'Ends', at: marketingCampaign?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.marketingCampaign.hasValue() &&
    this.permissions.can('marketing.contests.manage')
      ? this.store.steps(this.marketingCampaign.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const marketingCampaign = this.marketingCampaign.hasValue()
        ? this.marketingCampaign.value()
        : undefined;
      return {
        title: marketingCampaign
          ? marketingCampaignTitle(marketingCampaign)
          : 'Contest',
        description: marketingCampaign?.message,
        isPrivate: true,
      };
    });
  }

  protected async move(status: MarketingCampaignStatus): Promise<void> {
    const marketingCampaign = this.marketingCampaign.value();
    if (!marketingCampaign) return;
    await this.moving.run(async () =>
      this.marketingCampaign.set(
        await this.store.move(marketingCampaign, status),
      ),
    );
  }
  protected async save(changes: Partial<MarketingCampaign>): Promise<void> {
    const marketingCampaign = this.marketingCampaign.value();
    if (!marketingCampaign) return;
    await this.saving.run(async () =>
      this.marketingCampaign.set(
        await this.store.change(marketingCampaign.id, changes),
      ),
    );
  }
}
