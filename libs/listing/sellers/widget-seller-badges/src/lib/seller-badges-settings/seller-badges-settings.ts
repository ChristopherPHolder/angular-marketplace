import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  SellerBadgesOptions,
  readSellerBadgesOptions,
} from '../seller-badges-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'title', label: 'Heading', type: 'text' }],
};

/** The studio's form for “Seller badges”. */
@Component({
  selector: 'listing-seller-badges-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SellerBadgesSettings {
  readonly options = input<Partial<SellerBadgesOptions>>({});
  readonly optionsChange = output<Partial<SellerBadgesOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSellerBadgesOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
