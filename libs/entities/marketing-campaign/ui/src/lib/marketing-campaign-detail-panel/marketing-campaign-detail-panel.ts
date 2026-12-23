import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MarketingCampaign,
} from '@marketplace/entities/marketing-campaign/model';

import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** Everything about one marketing campaign beside a list, in groups that fold. */
@Component({
  selector: 'entity-marketing-campaign-detail-panel',
  imports: [
    DatePipe,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-detail-panel.html',
  styleUrl: './marketing-campaign-detail-panel.scss',
})
export class MarketingCampaignDetailPanel {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MARKETING_CAMPAIGN_CHANNEL_OPTIONS =
    MARKETING_CAMPAIGN_CHANNEL_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(
      this.marketingCampaign().id,
    );
    this.copied.set(true);
  }
}
