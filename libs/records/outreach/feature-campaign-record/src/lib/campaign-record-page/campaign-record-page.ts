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
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignCard,
  CampaignHighlight,
  CampaignInspector,
  CampaignLabel,
  CampaignTitlePipe,
} from '@marketplace/entities/campaign/ui';

/** One record: campaign, the way it looks across the market. */
@Component({
  selector: 'records-campaign-record-page',
  imports: [
    Alert,
    CampaignCard,
    CampaignHighlight,
    CampaignInspector,
    CampaignLabel,
    CampaignTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './campaign-record-page.html',
  styleUrl: './campaign-record-page.scss',
})
export class CampaignRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CampaignRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CampaignLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Campaign',
      description: 'One record: campaign.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Campaign>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<CampaignDraft>),
    );
    this.record.reload();
  }
}
