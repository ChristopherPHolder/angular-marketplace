import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Question } from '@marketplace/entities/question/model';
import { QuestionCard } from '@marketplace/entities/question/ui';
import { QuestionsAndAnswersOptions } from '../questions-and-answers-options';

/** A short list to read from top to bottom. */
@Component({
  selector: 'listing-questions-and-answers-full',
  imports: [QuestionCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of questions(); track item.id) {
      <li><entity-question-card [question]="item" /></li>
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
      gap: calc(var(--space) * 3);
    }
  `,
})
export class QuestionsAndAnswersFull {
  readonly options = input.required<QuestionsAndAnswersOptions>();
  readonly questions = input.required<readonly Question[]>();
}
