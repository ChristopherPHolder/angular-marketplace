import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ViewingSlotsOptions,
  readViewingSlotsOptions,
} from '../viewing-slots-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Viewing slots”. */
@Component({
  selector: 'listing-viewing-slots-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ViewingSlotsSettings {
  readonly options = input<Partial<ViewingSlotsOptions>>({});
  readonly optionsChange = output<Partial<ViewingSlotsOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readViewingSlotsOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
