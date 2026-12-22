import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ContactCardOptions,
  readContactCardOptions,
} from '../contact-card-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'label', label: 'Text of the button', type: 'text' },
    { name: 'link', label: 'Where the button leads', type: 'text' },
    { name: 'name', label: 'Name of the person or team', type: 'text' },
    { name: 'about', label: 'What they do', type: 'text' },
    { name: 'picture', label: 'Address of their picture', type: 'text' },
    { name: 'phone', label: 'Phone number', type: 'text' },
    { name: 'email', label: 'Email address', type: 'text' },
    { name: 'hours', label: 'When somebody answers', type: 'text' },
  ],
};

/** The studio's form for “Contact card”. */
@Component({
  selector: 'blocks-contact-card-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ContactCardSettings {
  readonly options = input<Partial<ContactCardOptions>>({});
  readonly optionsChange = output<Partial<ContactCardOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readContactCardOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
