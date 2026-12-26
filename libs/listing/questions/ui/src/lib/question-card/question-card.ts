import { Component, booleanAttribute, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Question } from '@marketplace/entities/question/model';
import { HelpedButton } from '@marketplace/listing/parts/ui';

/**
 * One question, to read with its answer. Others say that it helped them. Content
 * is what else can be done with it, such as answering.
 */
@Component({
  selector: 'listing-question-card',
  imports: [DatePipe, HelpedButton, Icon, Link, MarketLink, TextPipe],
  templateUrl: './question-card.html',
  styleUrl: './question-card.scss',
})
export class QuestionCard {
  readonly question = input.required<Question>();
  /** How many it helped by now, where a page counts along. */
  readonly helpful = input<number>();
  /** Says what it is about, where questions about different things stand together. */
  readonly withListing = input(false, { transform: booleanAttribute });
  /** They asked or answered it, and nobody helps themselves. */
  readonly isOwn = input(false, { transform: booleanAttribute });
  /** Whoever looks can answer it, so nothing says that it waits for somebody. */
  readonly isToAnswer = input(false, { transform: booleanAttribute });
}
