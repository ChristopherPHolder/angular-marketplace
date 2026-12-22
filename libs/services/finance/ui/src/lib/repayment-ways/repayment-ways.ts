import { Component, computed, input, model } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import {
  Loan,
  RepaymentWay,
  costOf,
  repay,
} from '@marketplace/services/finance/util';

const WAYS: readonly {
  readonly value: RepaymentWay;
  readonly label: string;
  readonly note: string;
}[] = [
  {
    value: 'equal',
    label: 'The same every month',
    note: 'Easy to plan with.',
  },
  {
    value: 'falling',
    label: 'Less every month',
    note: 'Starts high, and costs the least interest.',
  },
  {
    value: 'last-large',
    label: 'Little now, a lot at the end',
    note: 'For when you know that money comes later, such as from selling it again.',
  },
];

/** The same loan paid back in three ways, with what each one costs. */
@Component({
  selector: 'services-repayment-ways',
  imports: [AmountPipe, Radio, RadioOption, TextPipe],
  template: `
    <ds-radio
      [label]="'How you pay it back' | text"
      appearance="card"
      [value]="way()"
      (valueChange)="choose($event)"
    >
      @for (option of options(); track option.value) {
        <ds-radio-option
          [value]="option.value"
          [description]="option.note | text"
        >
          {{ option.label | text }}
          <dl slot="end">
            <div>
              <dt>{{ 'First' | text }}</dt>
              <dd>{{ option.first | amount: 'money' }}</dd>
            </div>
            <div>
              <dt>{{ 'Last' | text }}</dt>
              <dd>{{ option.last | amount: 'money' }}</dd>
            </div>
            <div>
              <dt>{{ 'Interest' | text }}</dt>
              <dd>{{ option.cost | amount: 'money' }}</dd>
            </div>
          </dl>
        </ds-radio-option>
      }
    </ds-radio>
  `,
  styles: `
    dl {
      display: grid;
      gap: var(--space);
      margin: 0;
      font-size: 0.875rem;
      font-weight: 400;
      font-variant-numeric: tabular-nums;
    }

    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
    }

    dt {
      color: var(--color-text-muted);
    }

    dd {
      margin: 0;
    }
  `,
})
export class RepaymentWays {
  readonly loan = input.required<Loan>();
  readonly way = model<RepaymentWay>('equal');

  protected readonly options = computed(() =>
    WAYS.map((way) => {
      const payments = repay(this.loan(), { way: way.value });
      const { monthly, cost } = costOf(payments);
      return { ...way, first: monthly, last: payments.at(-1)?.amount, cost };
    }),
  );

  protected choose(value: string): void {
    const way = WAYS.find((option) => option.value === value);
    if (way) this.way.set(way.value);
  }
}
