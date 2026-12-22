import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ProductHeroOptions,
  readProductHeroOptions,
} from '../product-hero-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'show',
      label: 'What to show',
      type: 'choice',
      options: toOptions(['most-wanted', 'newest']),
    },
    { name: 'label', label: 'Text of the button', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Product hero”. */
@Component({
  selector: 'blocks-product-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ProductHeroSettings {
  readonly options = input<Partial<ProductHeroOptions>>({});
  readonly optionsChange = output<Partial<ProductHeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readProductHeroOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
