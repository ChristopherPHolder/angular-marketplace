import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { StepOfText, StepsOptions, readStepsOptions } from '../steps-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'steps',
      label: 'Steps',
      type: 'long-text',
      help: 'One per line: title | text | picture | shows',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Steps”. */
@Component({
  selector: 'blocks-steps-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class StepsSettings {
  readonly options = input<Partial<StepsOptions>>({});
  readonly optionsChange = output<Partial<StepsOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readStepsOptions(this.options());
    return {
      ...options,
      steps: options.steps
        .map((item) =>
          [item.title, item.text, item.picture, item.shows].join(' | '),
        )
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      steps: linesOf(values['steps']).map((line): StepOfText => {
        const [title = '', text = '', picture = '', shows = ''] =
          splitLine(line);
        return {
          title,
          text,
          ...(picture && { picture }),
          ...(shows && { shows }),
        };
      }),
    });
  }
}
