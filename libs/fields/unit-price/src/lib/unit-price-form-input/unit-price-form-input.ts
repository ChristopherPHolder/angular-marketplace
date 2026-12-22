import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { USUAL_AMOUNTS, UnitPrice, readUnitPrice } from '../unit-price';

/** Unit price in the sell form. */
@Component({
  selector: 'field-unit-price-form-input',
  imports: [NumberInput, Select, TextPipe],
  template: `
    <ds-number-input
      [label]="attribute().label | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [min]="0"
      [decimalSeparator]="separator()"
      [value]="value()?.amount ?? draft()"
      [required]="attribute().required ?? false"
      (valueChange)="change($event, per())"
    >
      <span slot="start">{{ currency() }}</span>
    </ds-number-input>
    <select
      dsSelect
      [attr.aria-label]="'For how much' | text"
      [options]="amounts()"
      [value]="per()"
      (valueChange)="pick($event)"
    ></select>
  `,
  styles: `
    :host {
      display: flex;
      gap: calc(var(--space) * 2);
    }
    ds-number-input {
      flex: 2;
    }
    select {
      flex: 1;
      min-inline-size: 6em;
    }
  `,
})
export class UnitPriceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<UnitPrice | undefined, unknown>(undefined, {
    transform: readUnitPrice,
  });
  readonly valueChange = output<UnitPrice | undefined>();

  private readonly texts = inject(Texts);
  private readonly market = inject(MarketStore);

  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  protected readonly draft = signal<number | null>(null);
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  protected readonly amounts = computed<SelectOption[]>(() =>
    (this.attribute().options ?? USUAL_AMOUNTS).map((amount) => ({
      value: amount,
      label: this.texts.text('per {amount}', {
        amount: this.texts.text(amount),
      }),
    })),
  );
  protected readonly per = linkedSignal(
    () => this.value()?.per ?? this.amounts()[0]?.value ?? '',
  );

  protected pick(per: string): void {
    this.per.set(per);
    this.change(this.value()?.amount ?? this.draft(), per);
  }

  protected change(amount: number | null, per: string): void {
    this.draft.set(amount);
    this.valueChange.emit(
      readUnitPrice({ amount, currency: this.currency(), per }),
    );
  }
}
