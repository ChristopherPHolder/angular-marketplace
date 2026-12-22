import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  QUESTION_STATUSES,
  Question,
  questionOption,
  questionTitle,
} from '@marketplace/entities/question/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-question-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, NumberPipe, TextPipe],
  templateUrl: './question-row.html',
  styleUrl: './question-row.scss',
})
export class QuestionRow {
  readonly question = input.required<Question>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => questionTitle(this.question()));
  protected readonly status = computed(() =>
    questionOption(QUESTION_STATUSES, this.question().status),
  );
}
