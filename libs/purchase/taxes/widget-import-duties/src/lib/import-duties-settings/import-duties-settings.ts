import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ImportDutiesOptions,
  readImportDutiesOptions,
} from '../import-duties-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'value',
      label: 'What it costs at first',
      type: 'number',
      min: 10,
      max: 5000,
    },
    {
      name: 'delivery',
      label: 'Delivery at first',
      type: 'number',
      min: 0,
      max: 500,
    },
    { name: 'duty', label: 'Duty at first', type: 'number', min: 0, max: 20 },
    {
      name: 'rate',
      label: 'Tax where you live at first',
      type: 'number',
      min: 0,
      max: 27,
    },
  ],
};

/** The studio's form for “Import duties”. */
@Component({
  selector: 'purchase-import-duties-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ImportDutiesSettings {
  readonly options = input<Partial<ImportDutiesOptions>>({});
  readonly optionsChange = output<Partial<ImportDutiesOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readImportDutiesOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
