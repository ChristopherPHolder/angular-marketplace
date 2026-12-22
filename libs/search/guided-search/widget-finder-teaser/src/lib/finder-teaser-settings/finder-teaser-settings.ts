import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  FinderTeaserAdvice,
  FinderTeaserOptions,
  FinderTeaserQuestion,
  readFinderTeaserOptions,
} from '../finder-teaser-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'questions',
      label: 'Questions, with answers from little to much',
      type: 'long-text',
      help: 'One per line: text | answers',
    },
    {
      name: 'advice',
      label: 'Advice, from little to much',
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

/** The studio's form for “Finder teaser”. */
@Component({
  selector: 'search-finder-teaser-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class FinderTeaserSettings {
  readonly options = input<Partial<FinderTeaserOptions>>({});
  readonly optionsChange = output<Partial<FinderTeaserOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readFinderTeaserOptions(this.options());
    return {
      ...options,
      questions: options.questions
        .map((item) => [item.text, item.answers.join('; ')].join(' | '))
        .join('\n'),
      advice: options.advice
        .map((item) => [item.title, item.text].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      questions: linesOf(values['questions']).map(
        (line): FinderTeaserQuestion => {
          const [text = '', answers = ''] = splitLine(line);
          return {
            text,
            answers: answers.split(';').map((part) => part.trim()),
          };
        },
      ),
      advice: linesOf(values['advice']).map((line): FinderTeaserAdvice => {
        const [title = '', text = ''] = splitLine(line);
        return { title, text };
      }),
    });
  }
}
