import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  REWARD_KIND_OPTIONS,
  Reward,
  rewardOption,
} from '@marketplace/entities/reward/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RewardLabel } from '../reward-label/reward-label';
import { RewardTitlePipe } from '../reward-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-reward-row',
  imports: [
    Badge,
    CardLink,
    Image,
    MarketLink,
    NumberPipe,
    RewardLabel,
    RewardTitlePipe,
    TextPipe,
  ],
  templateUrl: './reward-row.html',
  styleUrl: './reward-row.scss',
})
export class RewardRow {
  readonly reward = input.required<Reward>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    rewardOption(REWARD_KIND_OPTIONS, this.reward().kind),
  );
}
