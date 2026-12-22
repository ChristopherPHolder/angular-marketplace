import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { classesOf, readEnergyClass } from '../energy-class';

/** Energy class in the sell form. */
@Component({
  selector: 'field-energy-class-form-input',
  imports: [Select, TextPipe],
  template: `
    <select
      dsSelect
      [attr.aria-label]="attribute().label | text"
      [placeholder]="'Look for it on the label' | text"
      [required]="attribute().required ?? false"
      [options]="classes()"
      [value]="value() ?? ''"
      (valueChange)="valueChange.emit($event || undefined)"
    ></select>
  `,
})
export class EnergyClassFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEnergyClass,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly classes = computed<SelectOption[]>(() =>
    classesOf(this.attribute()).map((letter) => ({
      value: letter,
      label: letter,
    })),
  );
}
