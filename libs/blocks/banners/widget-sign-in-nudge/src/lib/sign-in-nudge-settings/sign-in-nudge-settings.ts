import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  SignInNudgeOptions,
  readSignInNudgeOptions,
} from '../sign-in-nudge-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'label', label: 'Text of the button', type: 'text' },
    { name: 'link', label: 'Where the button leads', type: 'text' },
    {
      name: 'reasons',
      label: 'What it is good for',
      type: 'long-text',
      help: 'One per line',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** The studio's form for “Sign in nudge”. */
@Component({
  selector: 'blocks-sign-in-nudge-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SignInNudgeSettings {
  readonly options = input<Partial<SignInNudgeOptions>>({});
  readonly optionsChange = output<Partial<SignInNudgeOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readSignInNudgeOptions(this.options());
    return {
      ...options,
      reasons: options.reasons.join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      reasons: linesOf(values['reasons']),
    });
  }
}
