import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  DescriptionOptions,
  readDescriptionOptions,
} from '../description-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'lines',
      label: 'Lines to show before “Read on”',
      type: 'number',
      min: 2,
      max: 20,
    },
    {
      name: 'delivery',
      label: 'About delivery, in a tab of its own',
      type: 'long-text',
    },
    {
      name: 'returns',
      label: 'About returns, in a tab of its own',
      type: 'long-text',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Description”. */
@Component({
  selector: 'listing-description-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class DescriptionSettings {
  readonly options = input<Partial<DescriptionOptions>>({});
  readonly optionsChange = output<Partial<DescriptionOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readDescriptionOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
