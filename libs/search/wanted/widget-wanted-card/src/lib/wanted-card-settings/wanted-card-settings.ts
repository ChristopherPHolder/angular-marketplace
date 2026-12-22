import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  WantedCardOptions,
  readWantedCardOptions,
} from '../wanted-card-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says above the form', type: 'text' },
    { name: 'submit', label: 'Text of the button', type: 'text' },
    { name: 'thanks', label: 'What it says afterwards', type: 'text' },
  ],
};

/** The studio's form for “Wanted card”. */
@Component({
  selector: 'search-wanted-card-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class WantedCardSettings {
  readonly options = input<Partial<WantedCardOptions>>({});
  readonly optionsChange = output<Partial<WantedCardOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readWantedCardOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
