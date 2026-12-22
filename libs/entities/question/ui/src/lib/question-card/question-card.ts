import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  QUESTION_STATUSES,
  Question,
  questionOption,
  questionTitle,
} from '@marketplace/entities/question/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuestionHighlight } from '../question-highlight/question-highlight';

/** Question for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-question-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    QuestionHighlight,
    TextPipe,
  ],
  templateUrl: './question-card.html',
  styleUrl: './question-card.scss',
})
export class QuestionCard {
  readonly question = input.required<Question>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => questionTitle(this.question()));
  protected readonly status = computed(() =>
    questionOption(QUESTION_STATUSES, this.question().status),
  );
}
