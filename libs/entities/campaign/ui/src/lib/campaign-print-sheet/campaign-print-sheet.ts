import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  Campaign,
} from '@marketplace/entities/campaign/model';

import { CampaignLabel } from '../campaign-label/campaign-label';
import { CampaignTitlePipe } from '../campaign-title-pipe';

/** One campaign on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-campaign-print-sheet',
  imports: [
    CampaignLabel,
    CampaignTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './campaign-print-sheet.html',
  styleUrl: './campaign-print-sheet.scss',
})
export class CampaignPrintSheet {
  readonly campaign = input.required<Campaign>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CAMPAIGN_GOAL_OPTIONS = CAMPAIGN_GOAL_OPTIONS;
  protected readonly CAMPAIGN_PLACEMENT_OPTIONS = CAMPAIGN_PLACEMENT_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
