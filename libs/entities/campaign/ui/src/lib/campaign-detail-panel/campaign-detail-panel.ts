import { Component, input, signal } from '@angular/core';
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

import { CampaignTitlePipe } from '../campaign-title-pipe';

/** Everything about one campaign beside a list, in groups that fold. */
@Component({
  selector: 'entity-campaign-detail-panel',
  imports: [CampaignTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './campaign-detail-panel.html',
  styleUrl: './campaign-detail-panel.scss',
})
export class CampaignDetailPanel {
  readonly campaign = input.required<Campaign>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CAMPAIGN_GOAL_OPTIONS = CAMPAIGN_GOAL_OPTIONS;
  protected readonly CAMPAIGN_PLACEMENT_OPTIONS = CAMPAIGN_PLACEMENT_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.campaign().id);
    this.copied.set(true);
  }
}
