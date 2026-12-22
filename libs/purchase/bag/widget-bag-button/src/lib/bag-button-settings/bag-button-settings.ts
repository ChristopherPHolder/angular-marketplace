import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { BagButtonOptions, readBagButtonOptions } from '../bag-button-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'title', label: 'Heading', type: 'text' }],
};

/** The studio's form for “Bag button”. */
@Component({
  selector: 'purchase-bag-button-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class BagButtonSettings {
  readonly options = input<Partial<BagButtonOptions>>({});
  readonly optionsChange = output<Partial<BagButtonOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readBagButtonOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
