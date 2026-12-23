import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Campaign } from '@marketplace/entities/campaign/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CampaignTitlePipe } from '../campaign-title-pipe';

/** The campaigns by their picture, large enough to recognise. */
@Component({
  selector: 'entity-campaign-wall',
  imports: [CampaignTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './campaign-wall.html',
  styleUrl: './campaign-wall.scss',
})
export class CampaignWall {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.campaigns().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.campaigns().length - this.pictured().length,
  );
}
