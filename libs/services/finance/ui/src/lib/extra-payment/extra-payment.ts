import { Component, computed, input, model } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Slider } from '@marketplace/design-system/slider';
import {
  Loan,
  RepaymentWay,
  effectOfExtra,
} from '@marketplace/services/finance/util';

/** What a little more every month changes: when it is done, and what it saves. */
@Component({
  selector: 'services-extra-payment',
  imports: [AmountPipe, Slider, TextPipe],
  template: `
    <p class="amount">
      <span>{{ 'On top every month' | text }}</span>
      <output>{{ extra() | amount: 'money' }}</output>
    </p>
    <ds-slider
      [label]="'On top every month' | text"
      [min]="0"
      [max]="most()"
      [step]="step()"
      [(value)]="extra"
    />
    <p aria-live="polite">
      @if (effect(); as effect) {
        {{
          effect.monthsLess === 1
            ? ('You are done one month earlier and save {saved}.'
              | text: { saved: effect.saved | amount: 'money' })
            : ('You are done {months} months earlier and save {saved}.'
              | text
                : {
                    months: effect.monthsLess,
                    saved: effect.saved | amount: 'money',
                  })
        }}
      } @else {
        {{ 'Move it to see how much sooner you are done.' | text }}
      }
    </p>
  `,
  styles: `
    p {
      margin: 0;
    }

    .amount {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
    }

    output {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class ExtraPayment {
  readonly loan = input.required<Loan>();
  readonly way = input<RepaymentWay>('equal');
  readonly extra = model(0);

  /** Twice as fast is enough to play with. */
  protected readonly most = computed(() => {
    const { amount, months } = this.loan();
    return Math.max(this.step(), roundUp(amount / months, this.step()));
  });
  protected readonly step = computed(() =>
    this.loan().amount / this.loan().months > 200 ? 25 : 5,
  );
  protected readonly effect = computed(() => {
    const effect = effectOfExtra(this.loan(), {
      way: this.way(),
      extra: this.extra(),
    });
    return effect.saved > 0 ? effect : undefined;
  });
}

const roundUp = (value: number, step: number) => Math.ceil(value / step) * step;
