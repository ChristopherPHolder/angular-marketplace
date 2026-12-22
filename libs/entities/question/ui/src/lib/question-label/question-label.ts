import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Question, questionTitle } from '@marketplace/entities/question/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-question-label',
  imports: [Icon, MarketLink],
  templateUrl: './question-label.html',
  styleUrl: './question-label.scss',
})
export class QuestionLabel {
  readonly question = input.required<Question>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => questionTitle(this.question()));
}
