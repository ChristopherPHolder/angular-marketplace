import { Component, computed, input } from '@angular/core';
import {
  Kind,
  Thing,
  amountField,
  currencyOf,
  numberOf,
  tellingFields,
} from '@marketplace/core/kinds/util';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { KindName } from '../kind-name/kind-name';
import { KindValuePipe } from '../kind-value-pipe';
import { ThingsPipe } from '../things-pipe';

/** In one column for each status, with what each column adds up to. */
@Component({
  selector: 'core-kind-board',
  imports: [
    KindName,
    KindValuePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    ThingsPipe,
  ],
  templateUrl: './kind-board.html',
  styleUrl: './kind-board.scss',
})
export class KindBoard<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() => amountField(this.kind()));
  protected readonly facts = computed(() =>
    tellingFields(this.kind(), 3).filter((field) => field !== this.amount()),
  );
  protected readonly columns = computed(() =>
    (this.kind().statuses ?? []).map((status) => {
      const all = this.all().filter((one) => one.status === status.value);
      return { status, all, sum: this.sumOf(all) };
    }),
  );

  private sumOf(some: readonly T[]) {
    const field = this.amount();
    return (
      field && {
        amount: some.reduce((sum, one) => sum + numberOf(one, field), 0),
        isMoney: field.kind === 'money',
        currency: currencyOf(this.all(), field),
      }
    );
  }
}
