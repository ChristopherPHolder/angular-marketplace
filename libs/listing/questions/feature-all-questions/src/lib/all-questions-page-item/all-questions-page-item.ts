import { Component, computed, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Question, questionTitle } from '@marketplace/entities/question/model';

/**
 * What tells one of the questions from the others: the first cell of its row.
 */
@Component({
  selector: 'listing-all-questions-page-item',
  imports: [Icon],
  template: `<span class="mark"><ds-icon name="help" [size]="20" /></span>
    <div>
      <strong>{{ title() }}</strong>
      <small>{{ question().askedByName }}</small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image,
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
    a,
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class AllQuestionsPageItem {
  readonly question = input.required<Question>();

  protected readonly title = computed(() => questionTitle(this.question()));
}
