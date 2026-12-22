import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Question } from '@marketplace/entities/question/model';
import { QuestionRow } from '@marketplace/entities/question/ui';
import { QuestionsAndAnswersOptions } from '../questions-and-answers-options';

/** Many in little space. */
@Component({
  selector: 'listing-questions-and-answers-compact',
  imports: [QuestionRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of questions(); track item.id) {
      <li><entity-question-row [question]="item" /></li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class QuestionsAndAnswersCompact {
  readonly options = input.required<QuestionsAndAnswersOptions>();
  readonly questions = input.required<readonly Question[]>();
}
