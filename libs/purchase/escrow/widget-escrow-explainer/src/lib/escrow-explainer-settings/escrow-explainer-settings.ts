import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  EscrowExplainerOptions,
  EscrowExplainerStep,
  readEscrowExplainerOptions,
} from '../escrow-explainer-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'steps',
      label: 'Steps',
      type: 'long-text',
      help: 'One per line: title | text',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Escrow explainer”. */
@Component({
  selector: 'purchase-escrow-explainer-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class EscrowExplainerSettings {
  readonly options = input<Partial<EscrowExplainerOptions>>({});
  readonly optionsChange = output<Partial<EscrowExplainerOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readEscrowExplainerOptions(this.options());
    return {
      ...options,
      steps: options.steps
        .map((item) => [item.title, item.text].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      steps: linesOf(values['steps']).map((line): EscrowExplainerStep => {
        const [title = '', text = ''] = splitLine(line);
        return { title, text };
      }),
    });
  }
}
