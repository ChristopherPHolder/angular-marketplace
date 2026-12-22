import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import {
  Campaign,
  budgetUsed,
  clickRate,
} from '@marketplace/entities/campaign/model';

/** What people look for in a campaign. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-campaign-highlight',
  imports: [MoneyPipe, NumberPipe, Progress, TextPipe],
  templateUrl: './campaign-highlight.html',
  styleUrl: './campaign-highlight.scss',
})
export class CampaignHighlight {
  readonly campaign = input.required<Campaign>();

  protected readonly used = computed(() => budgetUsed(this.campaign()));
  protected readonly rate = computed(() => clickRate(this.campaign()));
}
