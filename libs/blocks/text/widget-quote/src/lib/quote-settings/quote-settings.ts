import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { QuoteOptions, readQuoteOptions } from '../quote-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'quote', label: 'The sentence', type: 'text' },
    { name: 'author', label: 'Who said it, if somebody did', type: 'text' },
    { name: 'about', label: 'What they do', type: 'text' },
    { name: 'picture', label: 'Address of their picture', type: 'text' },
  ],
};

/** The studio's form for “Quote”. */
@Component({
  selector: 'blocks-quote-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class QuoteSettings {
  readonly options = input<Partial<QuoteOptions>>({});
  readonly optionsChange = output<Partial<QuoteOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readQuoteOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
