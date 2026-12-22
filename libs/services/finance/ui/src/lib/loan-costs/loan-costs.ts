import { Component, computed, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Payment, costOf } from '@marketplace/services/finance/util';

/**
 * What a loan comes to, in the few numbers that matter. A payment that isn't
 * like the others is always named, so nobody is surprised by it.
 */
@Component({
  selector: 'services-loan-costs',
  imports: [AmountPipe, TextPipe],
  template: `
    <p class="monthly">
      <span>{{ (isFalling() ? 'The first month' : 'A month') | text }}</span>
      <strong>{{ cost().monthly | amount: 'money' }}</strong>
    </p>
    <dl>
      <div>
        <dt>{{ 'You borrow' | text }}</dt>
        <dd>{{ borrowed() | amount: 'money' }}</dd>
      </div>
      @if (last(); as last) {
        <div>
          <dt>{{ 'The last payment' | text }}</dt>
          <dd>{{ last | amount: 'money' }}</dd>
        </div>
      }
      <div>
        <dt>{{ 'Interest' | text }}</dt>
        <dd>{{ cost().cost | amount: 'money' }}</dd>
      </div>
      @if (effectiveInterest(); as interest) {
        <div>
          <dt>{{ 'Real interest a year' | text }}</dt>
          <dd>{{ interest | amount: '%' }}</dd>
        </div>
      }
      <div class="total">
        <dt>{{ 'You pay back' | text }}</dt>
        <dd>{{ cost().total | amount: 'money' }}</dd>
      </div>
    </dl>
  `,
  styleUrl: './loan-costs.scss',
})
export class LoanCosts {
  readonly payments = input.required<readonly Payment[]>();
  /** In percent. Banks have to name it next to the interest. */
  readonly effectiveInterest = input<number>();

  protected readonly cost = computed(() => costOf(this.payments()));
  protected readonly borrowed = computed(() => {
    const first = this.payments().at(0);
    return first ? first.left + first.repaid : 0;
  });
  protected readonly isFalling = computed(() => {
    const [first, second] = this.payments();
    return second !== undefined && first.amount > second.amount + 0.02;
  });
  /** Only when it is much larger than the others. */
  protected readonly last = computed(() => {
    const amount = this.payments().at(-1)?.amount ?? 0;
    return amount > this.cost().monthly * 1.5 ? amount : undefined;
  });
}
