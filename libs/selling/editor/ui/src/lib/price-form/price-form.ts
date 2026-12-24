import { Component, computed, inject, input, output } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Modules } from '@marketplace/core/modules/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Select } from '@marketplace/design-system/select';
import {
  LISTING_PER_OPTIONS,
  ListingPer,
  ListingSaleMode,
} from '@marketplace/entities/listing/model';
import { EditorValues } from '@marketplace/selling/editor/util';

interface SaleWay {
  readonly value: ListingSaleMode;
  readonly label: string;
  readonly hint: string;
  /** The part of the market it needs. */
  readonly module?: string;
}

const WAYS: readonly SaleWay[] = [
  {
    value: 'fixed-price',
    label: 'Fixed price',
    hint: 'The first one who pays gets it.',
  },
  {
    value: 'offers',
    label: 'Offers welcome',
    hint: 'People say what they would pay. You have 2 days to answer.',
    module: 'purchase/offers',
  },
  {
    value: 'auction',
    label: 'Auction',
    hint: 'It starts at your price and goes to whoever bids the most.',
    module: 'purchase/auctions',
  },
  {
    value: 'rental',
    label: 'Rental',
    hint: 'It comes back to you.',
    module: 'services/rentals',
  },
  {
    value: 'contact',
    label: 'On request',
    hint: 'No price. People write to you first.',
    module: 'communication/messages',
  },
];

/** How it is sold, for how much, and how many there are. */
@Component({
  selector: 'selling-price-form',
  imports: [
    FormField,
    Input,
    NumberInput,
    Radio,
    RadioOption,
    Select,
    TextPipe,
  ],
  templateUrl: './price-form.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 4);
    }
    .row > * {
      flex: 1 1 11rem;
      max-inline-size: 16rem;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class PriceForm {
  private readonly market = inject(MarketStore);
  private readonly modules = inject(Modules);
  private readonly texts = inject(Texts);

  readonly values = input.required<EditorValues>();
  /** With versions, each has its own number. */
  readonly hasVersions = input(false);
  readonly changed = output<Partial<EditorValues>>();

  protected readonly currency = computed(
    () => this.values().currency || this.market.configuration().currency,
  );
  /** Nothing to pick where there is only one. */
  protected readonly currencies = computed(() => {
    const { selling } = this.market.configuration();
    const allowed = new Set([...(selling?.currencies ?? []), this.currency()]);
    return allowed.size > 1
      ? [...allowed].map((value) => ({ value, label: value }))
      : [];
  });
  protected readonly ways = computed(() =>
    WAYS.filter(
      ({ module, value }) =>
        !module ||
        this.modules.isOn(module) ||
        value === this.values().saleMode,
    ),
  );
  protected readonly pers = computed(() =>
    LISTING_PER_OPTIONS.map(({ value, label }) => ({
      value,
      label: this.texts.text(label),
    })),
  );
  protected readonly asksHowMany = computed(
    () => this.market.configuration().selling?.asks?.quantity !== false,
  );
  protected readonly priceLabel = computed(() =>
    this.values().saleMode === 'auction' ? 'Starts at' : 'Price',
  );

  protected setWay(value: string): void {
    const saleMode = WAYS.find((one) => one.value === value)?.value;
    if (saleMode) this.changed.emit({ saleMode });
  }

  protected setPer(value: string): void {
    const per = LISTING_PER_OPTIONS.find((one) => one.value === value)?.value;
    if (per) this.changed.emit({ per: per satisfies ListingPer });
  }
}
