import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { DepositBack } from '@marketplace/services/rentals/util';
import { Money } from '@marketplace/toolkit/money';

export type SettledDeposit = DepositBack & { readonly deposit: Money };

/** What comes back of a deposit, and why some of it may not. */
@Component({
  selector: 'services-deposit-result',
  imports: [MoneyPipe, TextPipe],
  template: `
    <dl>
      <div>
        <dt>{{ 'You left' | text }}</dt>
        <dd>{{ result().deposit | money }}</dd>
      </div>
      @for (part of result().kept; track part.reason) {
        <div>
          <dt>{{ part.reason | text }} ({{ part.count }})</dt>
          <dd>−{{ inMoney(part.amount) | money }}</dd>
        </div>
      }
      <div class="back">
        <dt>{{ 'You get back' | text }}</dt>
        <dd>{{ inMoney(result().back) | money }}</dd>
      </div>
    </dl>
    <p>
      {{
        (result().kept.length
          ? 'If the repair costs less, you get the rest as well.'
          : 'It is back in your account within three days.'
        ) | text
      }}
    </p>
  `,
  styles: `
    dl {
      display: grid;
      gap: calc(var(--space) * 2);
      max-inline-size: 28rem;
      margin: 0;
    }

    dl > div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
    }

    dt,
    p {
      color: var(--color-text-muted);
    }

    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }

    .back {
      padding-block-start: calc(var(--space) * 3);
      border-block-start: 1px solid var(--color-border);
      font-size: 1.125rem;
      font-weight: 700;
    }

    .back dt {
      color: inherit;
    }
  `,
})
export class DepositResult {
  readonly result = input.required<SettledDeposit>();

  protected inMoney(amount: number): Money {
    return { ...this.result().deposit, amount };
  }
}
