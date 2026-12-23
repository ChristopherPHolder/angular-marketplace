import { Component, input } from '@angular/core';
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

import { MarketingCampaignLabel } from '../marketing-campaign-label/marketing-campaign-label';
import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** One marketing campaign on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-marketing-campaign-print-sheet',
  imports: [
    DatePipe,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-print-sheet.html',
  styleUrl: './marketing-campaign-print-sheet.scss',
})
export class MarketingCampaignPrintSheet {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MARKETING_CAMPAIGN_CHANNEL_OPTIONS =
    MARKETING_CAMPAIGN_CHANNEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
