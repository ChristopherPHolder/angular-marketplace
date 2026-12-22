import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { readPercentage } from '../percentage';

/** Percentage in the sell form. */
@Component({
  selector: 'field-percentage-form-input',
  imports: [NumberInput, TextPipe],
  template: `
    <ds-number-input
      [label]="attribute().label | text"
      [decreaseLabel]="'Less' | text"
      [increaseLabel]="'More' | text"
      [required]="attribute().required ?? false"
      [decimalSeparator]="separator()"
      [value]="value() ?? null"
      (valueChange)="valueChange.emit($event ?? undefined)"
    >
      <span slot="end">%</span>
    </ds-number-input>
  `,
})
export class PercentageFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readPercentage,
  });
  readonly valueChange = output<number | undefined>();

  private readonly texts = inject(Texts);

  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
}
