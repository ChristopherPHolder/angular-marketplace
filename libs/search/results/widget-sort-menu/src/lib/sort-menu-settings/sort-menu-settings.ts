import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { SortMenuOptions, readSortMenuOptions } from '../sort-menu-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'label', label: 'Name of it', type: 'text' }],
};

/** The studio's form for “Sort menu”. */
@Component({
  selector: 'search-sort-menu-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SortMenuSettings {
  readonly options = input<Partial<SortMenuOptions>>({});
  readonly optionsChange = output<Partial<SortMenuOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSortMenuOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
