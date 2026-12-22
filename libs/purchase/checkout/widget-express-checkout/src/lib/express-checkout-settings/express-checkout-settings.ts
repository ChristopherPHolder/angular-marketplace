import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ExpressCheckoutOptions,
  readExpressCheckoutOptions,
} from '../express-checkout-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
};

/** The studio's form for “Express checkout”. */
@Component({
  selector: 'purchase-express-checkout-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ExpressCheckoutSettings {
  readonly options = input<Partial<ExpressCheckoutOptions>>({});
  readonly optionsChange = output<Partial<ExpressCheckoutOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readExpressCheckoutOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
