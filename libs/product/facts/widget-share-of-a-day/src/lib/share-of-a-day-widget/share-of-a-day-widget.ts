import { Component, computed, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { amountIn, roughly } from '@marketplace/product/basics/util';
import { SHARE_OF_A_DAY } from '../share-of-a-day-options';

/** What is in a portion, a package or your own amount, and what that is of a day. */
@Component({
  selector: 'product-share-of-a-day-widget',
  imports: [
    AmountPipe,
    FormField,
    Frame,
    NumberInput,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './share-of-a-day-widget.html',
  styleUrl: './share-of-a-day-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class ShareOfADayWidget {
  protected readonly options = SHARE_OF_A_DAY.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.table().length > 0,
  );

  /** What is in the amount the market counts by. */
  private readonly table = computed(() => {
    const { columns, lines } = this.listing.lines(this.options.field);
    const [what, howMuch] = columns;
    if (!howMuch) return [];
    return lines.map((line) => ({
      name: line[what.name],
      amount: amountIn(line[howMuch.name], howMuch),
      words: line[howMuch.name],
    }));
  });

  protected readonly choices = computed(() => {
    const { per, unit, portion, pack } = this.options;
    const sizes = [
      { value: 'portion', label: 'A portion', size: this.sizeOf(portion) },
      { value: 'per', label: 'By weight', size: per },
      { value: 'pack', label: 'All of it', size: this.sizeOf(pack) },
    ];
    return sizes.flatMap(({ size, ...choice }) =>
      size ? [{ ...choice, size, unit }] : [],
    );
  });
  private readonly picked = signal('');
  protected readonly choice = computed(() => {
    const choices = this.choices();
    const picked = this.picked();
    return picked === 'own' || choices.some(({ value }) => value === picked)
      ? picked
      : choices[0].value;
  });
  protected readonly own = signal<number | null>(null);
  private readonly size = computed(() => {
    const choice = this.choice();
    return choice === 'own'
      ? (this.own() ?? 0)
      : (this.choices().find(({ value }) => value === choice)?.size ?? 0);
  });

  protected readonly rows = computed(() => {
    const factor = this.size() / this.options.per;
    return this.table().map(({ name, amount, words }) => {
      if (!amount) return { name, words, amount, percent: undefined };
      const value = amount.value * factor;
      const need = amountIn(
        this.options.needs.find((one) => one.name === name)?.amount,
      );
      return {
        name,
        words,
        amount: { ...amount, value: roughly(value) },
        percent:
          need?.value && need.unit === amount.unit
            ? Math.round((value / need.value) * 100)
            : undefined,
      };
    });
  });

  protected pick(choice: string): void {
    // Your own amount starts with what is on the screen.
    if (choice === 'own') this.own.set(this.size());
    this.picked.set(choice);
  }

  /** Only when it is counted in the same unit: slices and milliliters aren't grams. */
  private sizeOf(field: string): number | undefined {
    const amount = this.listing.amount(field);
    if (!amount || (amount.unit ?? this.options.unit) !== this.options.unit) {
      return undefined;
    }
    return amount.value === this.options.per ? undefined : amount.value;
  }
}
