import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
} from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignCard,
  MarketingCampaignHighlight,
  MarketingCampaignInspector,
  MarketingCampaignLabel,
  MarketingCampaignTitlePipe,
} from '@marketplace/entities/marketing-campaign/ui';

/** One record: marketing campaign, the way it looks across the market. */
@Component({
  selector: 'records-marketing-campaign-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MarketingCampaignCard,
    MarketingCampaignHighlight,
    MarketingCampaignInspector,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-record-page.html',
  styleUrl: './marketing-campaign-record-page.scss',
})
export class MarketingCampaignRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(MarketingCampaignRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(MarketingCampaignLoader).one(() =>
    this.id(),
  );

  constructor() {
    describePage(() => ({
      title: 'Marketing campaign',
      description: 'One record: marketing campaign.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<MarketingCampaign>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(
        this.id(),
        changes as Partial<MarketingCampaignDraft>,
      ),
    );
    this.record.reload();
  }
}
