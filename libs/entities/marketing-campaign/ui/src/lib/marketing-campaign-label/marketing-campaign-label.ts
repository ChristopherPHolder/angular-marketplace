import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaign,
  marketingCampaignOption,
} from '@marketplace/entities/marketing-campaign/model';

/** Where it stands, in a word and a color: draft, planned, running, paused, done. */
@Component({
  selector: 'entity-marketing-campaign-label',
  imports: [Badge, TextPipe],
  templateUrl: './marketing-campaign-label.html',
  styleUrl: './marketing-campaign-label.scss',
})
export class MarketingCampaignLabel {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected readonly status = computed(() =>
    marketingCampaignOption(
      MARKETING_CAMPAIGN_STATUSES,
      this.marketingCampaign().status,
    ),
  );
}
