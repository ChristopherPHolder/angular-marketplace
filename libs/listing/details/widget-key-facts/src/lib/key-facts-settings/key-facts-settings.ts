import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import { KeyFactsOptions, readKeyFactsOptions } from '../key-facts-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading for screen readers', type: 'text' },
    { name: 'count', label: 'How many facts', type: 'number', min: 2, max: 12 },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Key facts”. */
@Component({
  selector: 'listing-key-facts-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class KeyFactsSettings {
  readonly options = input<Partial<KeyFactsOptions>>({});
  readonly optionsChange = output<Partial<KeyFactsOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readKeyFactsOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
