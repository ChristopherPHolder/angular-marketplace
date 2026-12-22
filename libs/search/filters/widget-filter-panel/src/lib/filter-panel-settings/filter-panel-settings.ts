import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  FilterPanelOptions,
  readFilterPanelOptions,
} from '../filter-panel-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'title', label: 'Heading', type: 'text' }],
};

/** The studio's form for “Filter panel”. */
@Component({
  selector: 'search-filter-panel-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class FilterPanelSettings {
  readonly options = input<Partial<FilterPanelOptions>>({});
  readonly optionsChange = output<Partial<FilterPanelOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readFilterPanelOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
