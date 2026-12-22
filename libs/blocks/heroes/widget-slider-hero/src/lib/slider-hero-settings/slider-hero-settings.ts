import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  SliderHeroOptions,
  WrittenSlide,
  readSliderHeroOptions,
} from '../slider-hero-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'count',
      label: 'How many listings, without slides of your own',
      type: 'number',
      min: 2,
      max: 8,
    },
    {
      name: 'seconds',
      label: 'Seconds for each, or 0 to stand still',
      type: 'number',
      min: 0,
      max: 30,
    },
    {
      name: 'slides',
      label: 'Slides',
      type: 'long-text',
      help: 'One per line: title | text | link | picture',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Slider hero”. */
@Component({
  selector: 'blocks-slider-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SliderHeroSettings {
  readonly options = input<Partial<SliderHeroOptions>>({});
  readonly optionsChange = output<Partial<SliderHeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readSliderHeroOptions(this.options());
    return {
      ...options,
      slides: options.slides
        .map((item) =>
          [item.title, item.text, item.link, item.picture].join(' | '),
        )
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      slides: linesOf(values['slides']).map((line): WrittenSlide => {
        const [title = '', text = '', link = '', picture = ''] =
          splitLine(line);
        return { title, text, link, picture };
      }),
    });
  }
}
