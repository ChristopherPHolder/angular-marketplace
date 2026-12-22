import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { FormAnswer } from '@marketplace/entities/form-answer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormAnswerHighlight } from '../form-answer-highlight/form-answer-highlight';
import { FormAnswerLabel } from '../form-answer-label/form-answer-label';
import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** Answer for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-form-answer-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    FormAnswerHighlight,
    FormAnswerLabel,
    FormAnswerTitlePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './form-answer-card.html',
  styleUrl: './form-answer-card.scss',
})
export class FormAnswerCard {
  readonly formAnswer = input.required<FormAnswer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
