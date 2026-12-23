import { Component, computed, inject } from '@angular/core';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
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
  Campaign,
  CampaignStatus,
  campaignTitle,
} from '@marketplace/entities/campaign/model';
import {
  CampaignCard,
  CampaignHighlight,
  CampaignInspector,
  CampaignLabel,
  CampaignTitlePipe,
} from '@marketplace/entities/campaign/ui';
import { AdCampaignPageFacts } from '../ad-campaign-page-facts/ad-campaign-page-facts';
import { AdCampaignPageStory } from '../ad-campaign-page-story/ad-campaign-page-story';

/** How this one is doing. */
@Component({
  selector: 'advertising-ad-campaign-page',
  imports: [
    ActionsMenu,
    AdCampaignPageFacts,
    AdCampaignPageStory,
    Alert,
    Arrangement,
    CampaignCard,
    CampaignHighlight,
    CampaignInspector,
    CampaignLabel,
    CampaignTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './ad-campaign-page.html',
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
export class AdCampaignPage {
  private readonly store = inject(CampaignsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('advertising.campaigns.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly campaign = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const campaign = this.campaign.hasValue()
      ? this.campaign.value()
      : undefined;
    return [
      { label: 'Starts', at: campaign?.startsAt },
      { label: 'Ends', at: campaign?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.campaign.hasValue() &&
    this.permissions.can('advertising.campaigns.manage')
      ? this.store.steps(this.campaign.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const campaign = this.campaign.hasValue()
        ? this.campaign.value()
        : undefined;
      return {
        title: campaign ? campaignTitle(campaign) : 'Ad campaign',
        description: 'How this one is doing.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: CampaignStatus): Promise<void> {
    const campaign = this.campaign.value();
    if (!campaign) return;
    await this.moving.run(async () =>
      this.campaign.set(await this.store.move(campaign, status)),
    );
  }
  protected async save(changes: Partial<Campaign>): Promise<void> {
    const campaign = this.campaign.value();
    if (!campaign) return;
    await this.saving.run(async () =>
      this.campaign.set(await this.store.change(campaign.id, changes)),
    );
  }
}
