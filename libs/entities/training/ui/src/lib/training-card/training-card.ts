import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Training } from '@marketplace/entities/training/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TrainingHighlight } from '../training-highlight/training-highlight';
import { TrainingLabel } from '../training-label/training-label';
import { TrainingTitlePipe } from '../training-title-pipe';

/** Training for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-training-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
    TrainingHighlight,
    TrainingLabel,
    TrainingTitlePipe,
  ],
  templateUrl: './training-card.html',
  styleUrl: './training-card.scss',
})
export class TrainingCard {
  readonly training = input.required<Training>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
