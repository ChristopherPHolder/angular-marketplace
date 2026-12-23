import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { MARKETING_CAMPAIGN_CHANNEL_OPTIONS } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignLabel,
  MarketingCampaignTitlePipe,
} from '@marketplace/entities/marketing-campaign/ui';
import { PlanStore } from '@marketplace/marketing/plan/data-access';
import {
  RunningCampaignsOptions,
  readRunningCampaignsOptions,
} from '../running-campaigns-options';

/** Campaigns that are out right now. */
@Component({
  selector: 'marketing-running-campaigns-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './running-campaigns-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((marketingCampaigns.hasValue() && !marketingCampaigns.value().items.length))`,
  },
})
export class RunningCampaignsWidget {
  private readonly widget = injectWidget<RunningCampaignsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlanStore);
  protected readonly options = readRunningCampaignsOptions(this.widget.options);
  protected readonly marketingCampaigns = this.store.list(() => ({
    sort: 'endsAt',
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
  protected readonly channelOptions = MARKETING_CAMPAIGN_CHANNEL_OPTIONS;
}
