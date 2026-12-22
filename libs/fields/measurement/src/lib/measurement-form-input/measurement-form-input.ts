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
  MEASUREMENT_UNITS,
  Measurement,
  readMeasurement,
} from '../measurement';

/** Everybody uses the unit the market chose. Without one, sellers choose. */
@Component({
  selector: 'field-measurement-form-input',
  imports: [NumberInput, Select, TextPipe],
  template: `
    <ds-number-input
      [label]="attribute().label | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [decimalSeparator]="separator()"
      [required]="attribute().required ?? false"
      [value]="value()?.value ?? null"
      (valueChange)="change($event, unit())"
    >
      @if (attribute().unit) {
        <span slot="end">{{ attribute().unit }}</span>
      }
    </ds-number-input>
    @if (!attribute().unit) {
      <select
        dsSelect
        [attr.aria-label]="'Unit' | text"
        [options]="units"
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

  protected readonly units: readonly SelectOption[] = MEASUREMENT_UNITS.map(
    (unit) => ({
      value: unit,
      label: unit.replace('2', '²').replace('3', '³'),
    }),
  );
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** Somebody can pick the unit before there is a number. */
  protected readonly unit = linkedSignal<string>(
    () => this.value()?.unit ?? this.attribute().unit ?? 'm',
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
