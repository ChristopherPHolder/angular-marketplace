import { Component, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Money } from '@marketplace/toolkit/money';

export interface AmountIdea {
  /** In English, with `{name}` for each value. */
  readonly label: string;
  readonly values?: Readonly<Record<string, string | number>>;
  readonly amount: Money;
}

/** Prices somebody can take instead of writing one. */
@Component({
  selector: 'entity-amount-ideas',
  imports: [MoneyPipe, TextPipe],
  template: `<div role="group" [attr.aria-label]="'Ideas' | text">
    @for (idea of ideas(); track idea.amount.amount) {
      <button
        type="button"
        [attr.aria-pressed]="wanted() === idea.amount.amount"
        (click)="chosen.emit(idea.amount.amount)"
      >
        <strong>{{ idea.amount | money }}</strong>
        {{ idea.label | text: idea.values }}
      </button>
    }
  </div>`,
  styles: `
    div {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    button {
      padding: calc(var(--space) * 2) calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: var(--color-text-muted);
      font: inherit;
      text-align: start;
      cursor: pointer;
      transition:
        border-color var(--motion) var(--ease-out),
        box-shadow var(--motion) var(--ease-out);

      &:hover {
        border-color: var(--color-primary);
      }
      &[aria-pressed='true'] {
        border-color: var(--color-primary);
        box-shadow: inset 0 0 0 1px var(--color-primary);
      }
      &:focus-visible {
        outline: 2px solid var(--color-focus);
        outline-offset: 2px;
      }
    }
    strong {
      display: block;
      color: var(--color-text);
    }
  `,
})
export class AmountIdeas {
  readonly ideas = input.required<readonly AmountIdea[]>();
  /** The price that is written right now. */
  readonly wanted = input<number | null>(null);
  readonly chosen = output<number>();
}
