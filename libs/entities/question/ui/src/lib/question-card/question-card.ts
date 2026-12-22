import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Question } from '@marketplace/entities/question/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuestionHighlight } from '../question-highlight/question-highlight';
import { QuestionLabel } from '../question-label/question-label';
import { QuestionTitlePipe } from '../question-title-pipe';

/** Question for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-question-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    QuestionHighlight,
    QuestionLabel,
    QuestionTitlePipe,
    TextPipe,
  ],
  templateUrl: './question-card.html',
  styleUrl: './question-card.scss',
})
export class QuestionCard {
  readonly question = input.required<Question>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
