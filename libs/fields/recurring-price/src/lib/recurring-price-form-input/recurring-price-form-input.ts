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
import {
  PERIODS,
  RecurringPrice,
  readRecurringPrice,
} from '../recurring-price';

/** Recurring price in the sell form. */
@Component({
  selector: 'field-recurring-price-form-input',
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
      (valueChange)="change($event, every())"
    >
      <span slot="start">{{ currency() }}</span>
    </ds-number-input>
    <select
      dsSelect
      [attr.aria-label]="'How often' | text"
      [options]="periods()"
      [value]="every()"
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
      min-inline-size: 7em;
    }
  `,
})
export class RecurringPriceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RecurringPrice | undefined, unknown>(undefined, {
    transform: readRecurringPrice,
  });
  readonly valueChange = output<RecurringPrice | undefined>();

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
  protected readonly periods = computed<SelectOption[]>(() => {
    const { options } = this.attribute();
    return PERIODS.filter(
      (period) => !options?.length || options.includes(period),
    ).map((period) => ({
      value: period,
      label: this.texts.text(`per ${period}`),
    }));
  });
  protected readonly every = linkedSignal<string>(() => {
    const periods = this.periods().map(({ value }) => value);
    return (
      this.value()?.every ??
      (periods.includes('month') ? 'month' : (periods[0] ?? 'month'))
    );
  });

  protected pick(every: string): void {
    this.every.set(every);
    this.change(this.value()?.amount ?? this.draft(), every);
  }

  protected change(amount: number | null, every: string): void {
    this.draft.set(amount);
    this.valueChange.emit(
      readRecurringPrice({ amount, currency: this.currency(), every }),
    );
  }
}
