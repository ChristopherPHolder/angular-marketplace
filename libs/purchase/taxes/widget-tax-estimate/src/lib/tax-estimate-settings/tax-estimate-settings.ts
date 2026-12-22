import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  TaxEstimateOptions,
  readTaxEstimateOptions,
} from '../tax-estimate-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'price',
      label: 'Price with tax at first',
      type: 'number',
      min: 10,
      max: 5000,
    },
    {
      name: 'rate',
      label: 'Tax where you live at first',
      type: 'number',
      min: 0,
      max: 27,
    },
  ],
};

/** The studio's form for “Tax estimate”. */
@Component({
  selector: 'purchase-tax-estimate-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class TaxEstimateSettings {
  readonly options = input<Partial<TaxEstimateOptions>>({});
  readonly optionsChange = output<Partial<TaxEstimateOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readTaxEstimateOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
