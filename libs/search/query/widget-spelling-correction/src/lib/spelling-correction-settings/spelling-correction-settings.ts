import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  SpellingCorrectionOptions,
  readSpellingCorrectionOptions,
} from '../spelling-correction-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'question', label: 'Words before the better one', type: 'text' },
  ],
};

/** The studio's form for “Spelling correction”. */
@Component({
  selector: 'search-spelling-correction-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SpellingCorrectionSettings {
  readonly options = input<Partial<SpellingCorrectionOptions>>({});
  readonly optionsChange = output<Partial<SpellingCorrectionOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSpellingCorrectionOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
