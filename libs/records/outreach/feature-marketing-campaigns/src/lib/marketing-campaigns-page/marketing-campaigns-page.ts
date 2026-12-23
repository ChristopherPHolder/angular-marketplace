import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import {
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaignDraft,
} from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignWays,
  MarketingCampaignRow,
} from '@marketplace/entities/marketing-campaign/ui';

/** Every record of this kind: marketing campaigns. */
@Component({
  selector: 'records-marketing-campaigns-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    MarketingCampaignRow,
    MarketingCampaignWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './marketing-campaigns-page.html',
  styleUrl: './marketing-campaigns-page.scss',
})
export class MarketingCampaignsPage {
  private readonly repository = inject(MarketingCampaignRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-startsAt',
    filters: ['status'],
  });
  protected readonly list = inject(MarketingCampaignLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-startsAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: MARKETING_CAMPAIGN_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Marketing campaigns',
      description: 'Every record of this kind: marketing campaigns.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<MarketingCampaignDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
