import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Question } from '@marketplace/entities/question/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuestionTitlePipe } from '../question-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-question-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, QuestionTitlePipe],
  templateUrl: './question-tile.html',
  styleUrl: './question-tile.scss',
})
export class QuestionTile {
  readonly question = input.required<Question>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
