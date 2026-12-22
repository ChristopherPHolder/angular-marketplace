import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  PriceAlertOptions,
  readPriceAlertOptions,
} from '../price-alert-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says above the form', type: 'text' },
    { name: 'submit', label: 'Text of the button', type: 'text' },
    { name: 'thanks', label: 'What it says afterwards', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Price alert”. */
@Component({
  selector: 'listing-price-alert-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class PriceAlertSettings {
  readonly options = input<Partial<PriceAlertOptions>>({});
  readonly optionsChange = output<Partial<PriceAlertOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readPriceAlertOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
