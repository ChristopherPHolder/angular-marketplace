import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  TRAINING_TOPIC_OPTIONS,
  Training,
  trainingOption,
} from '@marketplace/entities/training/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TrainingLabel } from '../training-label/training-label';
import { TrainingTitlePipe } from '../training-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-training-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    NumberPipe,
    TextPipe,
    TrainingLabel,
    TrainingTitlePipe,
  ],
  templateUrl: './training-row.html',
  styleUrl: './training-row.scss',
})
export class TrainingRow {
  readonly training = input.required<Training>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly topicOption = computed(() =>
    trainingOption(TRAINING_TOPIC_OPTIONS, this.training().topic),
  );
}
