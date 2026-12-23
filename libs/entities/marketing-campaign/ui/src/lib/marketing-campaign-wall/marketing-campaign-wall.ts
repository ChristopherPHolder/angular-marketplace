import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** The marketing campaigns by their picture, large enough to recognise. */
@Component({
  selector: 'entity-marketing-campaign-wall',
  imports: [MarketLink, MarketingCampaignTitlePipe, NumberPipe, TextPipe],
  templateUrl: './marketing-campaign-wall.html',
  styleUrl: './marketing-campaign-wall.scss',
})
export class MarketingCampaignWall {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.marketingCampaigns().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.marketingCampaigns().length - this.pictured().length,
  );
}
