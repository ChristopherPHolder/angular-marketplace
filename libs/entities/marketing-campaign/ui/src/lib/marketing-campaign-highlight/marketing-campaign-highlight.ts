import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  MarketingCampaign,
  openRate,
} from '@marketplace/entities/marketing-campaign/model';

/** What people look for in a marketing campaign. Every larger view has it in it. */
@Component({
  selector: 'entity-marketing-campaign-highlight',
  imports: [TextPipe],
  templateUrl: './marketing-campaign-highlight.html',
  styleUrl: './marketing-campaign-highlight.scss',
})
export class MarketingCampaignHighlight {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected readonly rate = computed(() => openRate(this.marketingCampaign()));
}
