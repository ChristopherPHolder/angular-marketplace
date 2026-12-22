import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  SellerCardOptions,
  readSellerCardOptions,
} from '../seller-card-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading for the design with a map', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Seller card”. */
@Component({
  selector: 'listing-seller-card-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SellerCardSettings {
  readonly options = input<Partial<SellerCardOptions>>({});
  readonly optionsChange = output<Partial<SellerCardOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSellerCardOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
