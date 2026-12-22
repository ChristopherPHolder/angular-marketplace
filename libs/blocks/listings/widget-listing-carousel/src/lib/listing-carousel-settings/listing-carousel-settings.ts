import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ListingCarouselOptions,
  readListingCarouselOptions,
} from '../listing-carousel-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'show',
      label: 'What to show',
      type: 'choice',
      options: toOptions(['newest', 'most-wanted', 'cheapest']),
    },
    {
      name: 'category',
      label: 'Id of a category, or empty for all of them',
      type: 'text',
    },
    { name: 'count', label: 'How many', type: 'number', min: 4, max: 24 },
    { name: 'link', label: 'Where all of them are', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Listing carousel”. */
@Component({
  selector: 'blocks-listing-carousel-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ListingCarouselSettings {
  readonly options = input<Partial<ListingCarouselOptions>>({});
  readonly optionsChange = output<Partial<ListingCarouselOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readListingCarouselOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
