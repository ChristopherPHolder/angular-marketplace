import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  CategoryBannerOptions,
  readCategoryBannerOptions,
} from '../category-banner-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'category',
      label: 'Name of the category, or empty for a featured one',
      type: 'text',
    },
    {
      name: 'spots',
      label: 'Where the pins go, as two percentages: 20 60',
      type: 'long-text',
      help: 'One per line',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** The studio's form for “Category banner”. */
@Component({
  selector: 'blocks-category-banner-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class CategoryBannerSettings {
  readonly options = input<Partial<CategoryBannerOptions>>({});
  readonly optionsChange = output<Partial<CategoryBannerOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readCategoryBannerOptions(this.options());
    return {
      ...options,
      spots: options.spots.join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      spots: linesOf(values['spots']),
    });
  }
}
