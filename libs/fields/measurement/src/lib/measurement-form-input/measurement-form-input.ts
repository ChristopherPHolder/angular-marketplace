import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import {
  Measurement,
  isAmount,
  readMeasurement,
  readMeasurementOptions,
  unitsFor,
} from '../measurement';

/** Everybody uses the unit the market chose. Sellers choose where there is none, and between grams and kilograms. */
@Component({
  selector: 'field-measurement-form-input',
  imports: [NumberInput, Select, TextPipe],
  template: `
    <ds-number-input
      [label]="attribute().label | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [min]="min()"
      [decimalSeparator]="separator()"
      [required]="attribute().required ?? false"
      [value]="value()?.value ?? null"
      (valueChange)="change($event, unit())"
    >
      @if (!units().length) {
        <span slot="end">{{ attribute().unit }}</span>
      }
    </ds-number-input>
    @if (units().length) {
      <select
        dsSelect
        [attr.aria-label]="'Unit' | text"
        [options]="units()"
        [value]="unit()"
        (valueChange)="pick($event)"
      ></select>
    }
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
      min-inline-size: 5em;
    }
  `,
})
export class MeasurementFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Measurement | undefined, unknown>(undefined, {
    transform: readMeasurement,
  });
  readonly valueChange = output<Measurement | undefined>();

  private readonly texts = inject(Texts);

  private readonly options = computed(() =>
    readMeasurementOptions(this.attribute().settings),
  );
  protected readonly units = computed<readonly SelectOption[]>(() =>
    unitsFor(this.attribute().unit, this.options()).map((unit) => ({
      value: unit,
      label: unit.replace('2', '²').replace('3', '³'),
    })),
  );
  protected readonly min = computed(() =>
    this.options().isAway || isAmount(this.unit()) ? 0 : undefined,
  );
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** Somebody can pick the unit before there is a number. */
  protected readonly unit = linkedSignal<string>(
    () =>
      this.value()?.unit ??
      this.attribute().unit ??
      (this.options().isAway ? 'km' : 'm'),
  );

  /** The number stays: people who pick another unit had the wrong one before. */
  protected pick(unit: string): void {
    this.unit.set(unit);
    this.change(this.value()?.value ?? null, unit);
  }

  protected change(value: number | null, unit: string): void {
    this.valueChange.emit(
      value === null ? undefined : readMeasurement({ value, unit }),
    );
  }
}
