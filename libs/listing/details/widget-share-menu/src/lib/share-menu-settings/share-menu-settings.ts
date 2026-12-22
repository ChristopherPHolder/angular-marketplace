import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import { ShareMenuOptions, readShareMenuOptions } from '../share-menu-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'text', label: 'What goes with the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Share menu”. */
@Component({
  selector: 'listing-share-menu-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ShareMenuSettings {
  readonly options = input<Partial<ShareMenuOptions>>({});
  readonly optionsChange = output<Partial<ShareMenuOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readShareMenuOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
