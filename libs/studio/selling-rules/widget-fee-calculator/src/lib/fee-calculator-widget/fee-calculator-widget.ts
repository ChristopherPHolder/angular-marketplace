import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { feeFor } from '@marketplace/core/selling/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { NamedKind, NumberSetting } from '@marketplace/studio/markets/ui';
import { SellingRulesStore } from '@marketplace/studio/selling-rules/data-access';

const PRICES = [5, 20, 100, 500, 2500, 10_000];

/** What a sale costs with the fees of the draft, and which of them counts. */
@Component({
  selector: 'studio-fee-calculator-widget',
  imports: [
    FormField,
    MoneyPipe,
    NumberSetting,
    Select,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './fee-calculator-widget.html',
  styleUrl: './fee-calculator-widget.scss',
})
export class FeeCalculatorWidget {
  protected readonly store = inject(SellingRulesStore);
  protected readonly price = signal(100);
  /** The first one, until somebody chooses another or it is gone. */
  protected readonly kind = linkedSignal<readonly NamedKind[], string>({
    source: this.store.kinds,
    computation: (kinds, before) => stillThere(kinds, before?.value),
  });
  protected readonly ways = computed(() =>
    this.store.ways().filter(({ isOpen }) => isOpen),
  );
  protected readonly way = linkedSignal<readonly NamedKind[], string>({
    source: this.ways,
    computation: (ways, before) => stillThere(ways, before?.value),
  });
  protected readonly fee = computed(() => this.costs(this.price()));
  protected readonly examples = computed(() =>
    PRICES.map((price) => {
      const fee = this.costs(price)?.amount ?? 0;
      return { price, fee, share: Math.round((fee / price) * 1000) / 10 };
    }),
  );

  protected toMoney(amount: number) {
    return { amount, currency: this.store.currency() };
  }

  private costs(price: number) {
    return feeFor(this.store.rules(), {
      price,
      kind: this.kind(),
      way: this.way(),
    });
  }
}

const stillThere = (all: readonly NamedKind[], before?: string): string =>
  all.some(({ name }) => name === before)
    ? String(before)
    : (all.at(0)?.name ?? '');
