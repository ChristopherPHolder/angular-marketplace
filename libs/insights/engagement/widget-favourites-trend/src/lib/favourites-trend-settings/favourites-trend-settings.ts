import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  FavouritesTrendOptions,
  readFavouritesTrendOptions,
} from '../favourites-trend-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['favorites', 'questions', 'shares']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
};

/** The studio's form for “Favourites trend”. */
@Component({
  selector: 'insights-favourites-trend-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class FavouritesTrendSettings {
  readonly options = input<Partial<FavouritesTrendOptions>>({});
  readonly optionsChange = output<Partial<FavouritesTrendOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readFavouritesTrendOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
