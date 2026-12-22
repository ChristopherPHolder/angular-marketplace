import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  QuestionAndAnswer,
  QuestionsAndAnswersBlockOptions,
  readQuestionsAndAnswersBlockOptions,
} from '../questions-and-answers-block-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'questions',
      label: 'Questions and answers',
      type: 'long-text',
      help: 'One per line: question | answer',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Questions and answers block”. */
@Component({
  selector: 'blocks-questions-and-answers-block-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class QuestionsAndAnswersBlockSettings {
  readonly options = input<Partial<QuestionsAndAnswersBlockOptions>>({});
  readonly optionsChange = output<Partial<QuestionsAndAnswersBlockOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readQuestionsAndAnswersBlockOptions(this.options());
    return {
      ...options,
      questions: options.questions
        .map((item) => [item.question, item.answer].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      questions: linesOf(values['questions']).map((line): QuestionAndAnswer => {
        const [question = '', answer = ''] = splitLine(line);
        return { question, answer };
      }),
    });
  }
}
