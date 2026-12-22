import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  VoiceSearchButtonOptions,
  readVoiceSearchButtonOptions,
} from '../voice-search-button-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
};

/** The studio's form for “Voice search button”. */
@Component({
  selector: 'search-voice-search-button-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class VoiceSearchButtonSettings {
  readonly options = input<Partial<VoiceSearchButtonOptions>>({});
  readonly optionsChange = output<Partial<VoiceSearchButtonOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readVoiceSearchButtonOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
