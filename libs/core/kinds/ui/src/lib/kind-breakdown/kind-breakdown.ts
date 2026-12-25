import { Component, computed, input, signal } from '@angular/core';
import {
  Kind,
  Thing,
  amountField,
  choiceFields,
  currencyOf,
  numberOf,
  statusField,
  valueOf,
} from '@marketplace/core/kinds/util';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { ThingsPipe } from '../things-pipe';

/** How many there are of each sort, and what they add up to. */
@Component({
  selector: 'core-kind-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe, ThingsPipe],
  templateUrl: './kind-breakdown.html',
  styleUrl: './kind-breakdown.scss',
})
export class KindBreakdown<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() => amountField(this.kind()));
  protected readonly currency = computed(() => {
    const field = this.amount();
    return field ? currencyOf(this.all(), field) : '';
  });
  protected readonly groups = computed(() =>
    [statusField(this.kind()), ...choiceFields(this.kind())]
      .filter((field) => field !== undefined)
      .slice(0, 4),
  );
  protected readonly chosen = signal('');
  protected readonly by = computed(
    () =>
      this.groups().find(({ name }) => name === this.chosen()) ??
      this.groups()[0],
  );
  protected readonly rows = computed(() => {
    const { name, options = [] } = this.by();
    const amount = this.amount();
    const all = this.all();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => valueOf(one, name) === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: amount
          ? found.reduce((total, one) => total + numberOf(one, amount), 0)
          : 0,
      };
    });
  });
}
