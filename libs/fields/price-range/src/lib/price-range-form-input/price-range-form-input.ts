import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { PriceRange, readPriceRange } from '../price-range';

/** Price range in the sell form. */
@Component({
  selector: 'field-price-range-form-input',
  imports: [NumberInput, TextPipe],
  template: `
    <ds-number-input
      [label]="'Lowest price' | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [min]="0"
      [decimalSeparator]="separator()"
      [value]="draft().amount"
      [required]="attribute().required ?? false"
      (valueChange)="change({ amount: $event })"
    >
      <span slot="start">{{ currency() }}</span>
    </ds-number-input>

    <ds-number-input
      [label]="'Highest price' | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [min]="0"
      [decimalSeparator]="separator()"
      [value]="draft().to"
      (valueChange)="change({ to: $event })"
    >
      <span slot="start">{{ currency() }}</span>
    </ds-number-input>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class PriceRangeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PriceRange | undefined, unknown>(undefined, {
    transform: readPriceRange,
  });
  readonly valueChange = output<PriceRange | undefined>();

  private readonly texts = inject(Texts);
  private readonly market = inject(MarketStore);

  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  /** Doesn't turn around what is still being typed: 100 to 1 becomes 100 to 150. */
  protected readonly draft = signal<{
    amount: number | null;
    to: number | null;
  }>({
    amount: null,
    to: null,
  });

  constructor() {
    effect(() => {
      const range = this.value();
      const draft = untracked(this.draft);
      const typed = readPriceRange({ ...draft, currency: range?.currency });
      if (range && (typed?.amount !== range.amount || typed?.to !== range.to)) {
        this.draft.set({ amount: range.amount, to: range.to ?? null });
      }
    });
  }

  protected change(changes: {
    amount?: number | null;
    to?: number | null;
  }): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(
      readPriceRange({ ...this.draft(), currency: this.currency() }),
    );
  }
}
