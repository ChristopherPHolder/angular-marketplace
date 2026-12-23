import { Component, computed, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Select } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import {
  BulkChange,
  Ending,
  PriceChange,
  QuantityChange,
} from '@marketplace/selling/inventory/util';

const PRICES: readonly {
  readonly value: PriceChange;
  readonly label: string;
}[] = [
  { value: 'keep', label: 'Leave it' },
  { value: 'percentage', label: 'By percent' },
  { value: 'amount', label: 'By amount' },
  { value: 'fixed', label: 'The same for all' },
];
const QUANTITIES: readonly {
  readonly value: QuantityChange;
  readonly label: string;
}[] = [
  { value: 'keep', label: 'Leave it' },
  { value: 'add', label: 'More or fewer' },
  { value: 'fixed', label: 'The same for all' },
];
const ENDINGS: readonly { readonly value: Ending; readonly label: string }[] = [
  { value: 'exact', label: 'As calculated' },
  { value: 'whole', label: 'Whole numbers' },
  { value: 'ninety-nine', label: 'Ending in .99' },
];

/** What should be different about all of them. */
@Component({
  selector: 'selling-change-form',
  imports: [
    FormField,
    NumberInput,
    SegmentedControl,
    SegmentedOption,
    Select,
    Switch,
    TextPipe,
  ],
  templateUrl: './change-form.html',
  styleUrl: './change-form.scss',
})
export class ChangeForm {
  readonly change = model.required<BulkChange>();

  protected readonly prices = PRICES;
  protected readonly quantities = QUANTITIES;
  protected readonly endings = ENDINGS;
  protected readonly priceHint = computed(() =>
    this.change().price === 'fixed'
      ? 'New price'
      : 'By how much? Below zero makes it cheaper.',
  );
  protected readonly quantityHint = computed(() =>
    this.change().quantity === 'add'
      ? 'How many more? Below zero takes away.'
      : 'How many of each',
  );

  protected set(changes: Partial<BulkChange>): void {
    this.change.update((change) => ({ ...change, ...changes }));
  }

  /** What suits five percent doesn't suit five hundred euros. */
  protected setPrice(value: string): void {
    this.set({
      price: value as PriceChange,
      priceBy: value === 'percentage' ? -10 : 0,
    });
  }

  protected setQuantity(value: string): void {
    this.set({ quantity: value as QuantityChange, quantityBy: 0 });
  }

  protected setEnding(value: string): void {
    this.set({ ending: value as Ending });
  }
}
