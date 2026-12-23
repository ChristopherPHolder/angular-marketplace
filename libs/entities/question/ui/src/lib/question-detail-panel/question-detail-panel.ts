import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionTitlePipe } from '../question-title-pipe';

/** Everything about one question beside a list, in groups that fold. */
@Component({
  selector: 'entity-question-detail-panel',
  imports: [DatePipe, NumberPipe, QuestionTitlePipe, TextPipe],
  templateUrl: './question-detail-panel.html',
  styleUrl: './question-detail-panel.scss',
})
export class QuestionDetailPanel {
  readonly question = input.required<Question>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.question().id);
    this.copied.set(true);
  }
}
