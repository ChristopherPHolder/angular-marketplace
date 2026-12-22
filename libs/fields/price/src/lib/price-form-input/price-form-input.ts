import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Price, readPrice } from '../price';

/** Price in the sell form. */
@Component({
  selector: 'field-price-form-input',
  imports: [NumberInput, TextPipe],
  template: `
    <ds-number-input
      [label]="attribute().label | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [min]="0"
      [decimalSeparator]="separator()"
      [value]="value()?.amount ?? null"
      [required]="attribute().required ?? false"
      (valueChange)="change($event)"
    >
      <span slot="start">{{ currency() }}</span>
    </ds-number-input>
  `,
})
export class PriceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Price | undefined, unknown>(undefined, {
    transform: readPrice,
  });
  readonly valueChange = output<Price | undefined>();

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

  protected change(amount: number | null): void {
    this.valueChange.emit(
      readPrice({ ...this.value(), amount, currency: this.currency() }),
    );
  }
}
