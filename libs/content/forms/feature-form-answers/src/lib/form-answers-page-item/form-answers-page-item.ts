import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { FormAnswer } from '@marketplace/entities/form-answer/model';
import { FormAnswerTitlePipe } from '@marketplace/entities/form-answer/ui';

/** Tells one of the answers from the others. */
@Component({
  selector: 'content-form-answers-page-item',
  imports: [FormAnswerTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="message" [size]="20" /></span>
    <div>
      <strong>{{ formAnswer() | formAnswerTitle }}</strong>
      <small>
        <span>{{ formAnswer().formName }}</span>
        @if (formAnswer().personId) {
          <span>{{ formAnswer().personName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class FormAnswersPageItem {
  readonly formAnswer = input.required<FormAnswer>();
}
