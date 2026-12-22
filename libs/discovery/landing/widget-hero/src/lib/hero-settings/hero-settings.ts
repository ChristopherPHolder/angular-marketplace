import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { HeroOptions, readHeroOptions } from '../hero-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'placeholder', label: 'Text in the search field', type: 'text' },
    {
      name: 'popular',
      label: 'What many look for',
      type: 'long-text',
      help: 'One per line',
    },
    { name: 'video', label: 'Address of the video', type: 'text' },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** The studio's form for “Hero”. */
@Component({
  selector: 'discovery-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class HeroSettings {
  readonly options = input<Partial<HeroOptions>>({});
  readonly optionsChange = output<Partial<HeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readHeroOptions(this.options());
    return {
      ...options,
      popular: options.popular.join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      popular: linesOf(values['popular']),
    });
  }
}
