import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import { BuyBoxOptions, readBuyBoxOptions } from '../buy-box-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'button', label: 'Text of the button', type: 'text' },
    { name: 'note', label: 'What it says below', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Buy box”. */
@Component({
  selector: 'purchase-buy-box-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class BuyBoxSettings {
  readonly options = input<Partial<BuyBoxOptions>>({});
  readonly optionsChange = output<Partial<BuyBoxOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readBuyBoxOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
