import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  AddressPickerOptions,
  readAddressPickerOptions,
} from '../address-picker-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'form', label: 'The form it fills in', type: 'text' },
  ],
};

/** The studio's form for “Address picker”. */
@Component({
  selector: 'account-address-picker-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class AddressPickerSettings {
  readonly options = input<Partial<AddressPickerOptions>>({});
  readonly optionsChange = output<Partial<AddressPickerOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readAddressPickerOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
