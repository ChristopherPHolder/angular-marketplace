import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Reward } from '@marketplace/entities/reward/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RewardHighlight } from '../reward-highlight/reward-highlight';
import { RewardLabel } from '../reward-label/reward-label';
import { RewardTitlePipe } from '../reward-title-pipe';

/** Reward for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-reward-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    RewardHighlight,
    RewardLabel,
    RewardTitlePipe,
    TextPipe,
  ],
  templateUrl: './reward-card.html',
  styleUrl: './reward-card.scss',
})
export class RewardCard {
  readonly reward = input.required<Reward>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
