import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  WhatChangedOptions,
  readWhatChangedOptions,
} from '../what-changed-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
};

/** The studio's form for “What changed”. */
@Component({
  selector: 'insights-what-changed-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class WhatChangedSettings {
  readonly options = input<Partial<WhatChangedOptions>>({});
  readonly optionsChange = output<Partial<WhatChangedOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readWhatChangedOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
