import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Question } from '@marketplace/entities/question/model';
import { QuestionTitlePipe } from '@marketplace/entities/question/ui';

/** How many questions there are, and which came last. Fits in a corner. */
@Component({
  selector: 'listing-questions-digest',
  imports: [NumberPipe, QuestionTitlePipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'questions' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (question of newest(); track question.id) {
          <li>{{ question | questionTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class QuestionsDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly Question[]>([]);
}
