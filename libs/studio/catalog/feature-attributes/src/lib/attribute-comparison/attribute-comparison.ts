import { Component, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  AttributeDifference,
  AttributeUse,
  CatalogStore,
} from '@marketplace/studio/catalog/data-access';

/** The columns, in the words of the form. */
const PARTS: Readonly<Record<AttributeDifference, string>> = {
  label: 'What it says',
  type: 'How it is answered',
  unit: 'Unit',
  options: 'Choices',
  group: 'Stands under',
  filter: 'A filter',
  onCard: 'On cards',
  required: 'Has to be answered',
  settings: 'Fine-tuning',
};

/** How different kinds ask the same thing, side by side. */
@Component({
  selector: 'studio-attribute-comparison',
  imports: [Button, MarketLink, Table, TableContainer, TextPipe],
  templateUrl: './attribute-comparison.html',
})
export class AttributeComparison {
  readonly use = input.required<AttributeUse>();
  readonly locked = input(false);
  readonly unified = output<AttributeDefinition>();

  private readonly store = inject(CatalogStore);
  private readonly texts = inject(Texts);
  protected readonly parts = PARTS;

  protected describe(
    attribute: AttributeDefinition,
    part: AttributeDifference,
  ): string {
    const value = attribute[part];
    if (Array.isArray(value))
      return value.map((one) => this.texts.text(one)).join(', ');
    if (part === 'type')
      return this.texts.text(this.store.labelOf(attribute.type));
    if (part === 'filter' || part === 'onCard' || part === 'required')
      return this.texts.text(value ? 'Yes' : 'No');
    if (part === 'settings')
      return (
        Object.values(attribute.settings ?? {})
          .map(String)
          .join(', ') || '–'
      );
    return value ? this.texts.text(String(value)) : '–';
  }
}
