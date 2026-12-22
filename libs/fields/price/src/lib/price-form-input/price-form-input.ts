import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Price, isPeriod, readPrice, readPriceOptions } from '../price';

/** Price in the sell form. */
@Component({
  selector: 'field-price-form-input',
  imports: [NumberInput, Select, TextPipe],
  templateUrl: './price-form-input.html',
  styleUrl: './price-form-input.scss',
})
export class PriceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Price | undefined, unknown>(undefined, {
    transform: readPrice,
  });
  readonly valueChange = output<Price | undefined>();

  private readonly texts = inject(Texts);
  private readonly market = inject(MarketStore);

  protected readonly options = computed(() =>
    readPriceOptions(this.attribute().settings),
  );
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** New amounts are in the currency of the attribute, or else of the market. */
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  protected readonly amounts = computed<readonly SelectOption[]>(() =>
    this.options().per.map((per) => ({
      value: per,
      label: isPeriod(per)
        ? this.texts.text(`per ${per}`)
        : this.texts.text('per {amount}', { amount: this.texts.text(per) }),
    })),
  );
  /** Stays as it was typed for as long as it means the same: 100 to 1 becomes 100 to 150. */
  protected readonly draft = linkedSignal<Price | undefined, Draft>({
    source: this.value,
    computation: (price, previous) =>
      previous && isSame(previous.value, price)
        ? previous.value
        : {
            amount: price?.amount ?? null,
            to: price?.to ?? null,
            per: price?.per ?? this.options().per[0],
          },
  });

  protected change(changes: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(
      readPrice({
        was: this.value()?.was,
        ...this.draft(),
        currency: this.currency(),
      }),
    );
  }
}

interface Draft {
  readonly amount: number | null;
  readonly to: number | null;
  readonly per?: string;
}

function isSame(draft: Draft, price: Price | undefined): boolean {
  const typed = readPrice({ ...draft, currency: price?.currency ?? 'EUR' });
  return (
    typed?.amount === price?.amount &&
    typed?.to === price?.to &&
    typed?.per === price?.per
  );
}
