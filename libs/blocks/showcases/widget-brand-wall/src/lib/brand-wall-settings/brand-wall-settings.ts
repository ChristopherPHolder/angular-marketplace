import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  Brand,
  BrandWallOptions,
  readBrandWallOptions,
} from '../brand-wall-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'brands',
      label: 'Brands',
      type: 'long-text',
      help: 'One per line: brand | text | picture | link',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Brand wall”. */
@Component({
  selector: 'blocks-brand-wall-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class BrandWallSettings {
  readonly options = input<Partial<BrandWallOptions>>({});
  readonly optionsChange = output<Partial<BrandWallOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readBrandWallOptions(this.options());
    return {
      ...options,
      brands: options.brands
        .map((item) =>
          [item.brand, item.text, item.picture, item.link].join(' | '),
        )
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      brands: linesOf(values['brands']).map((line): Brand => {
        const [brand = '', text = '', picture = '', link = ''] =
          splitLine(line);
        return {
          brand,
          ...(text && { text }),
          ...(picture && { picture }),
          ...(link && { link }),
        };
      }),
    });
  }
}
