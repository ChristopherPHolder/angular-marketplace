import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { Choices } from '../choices/choices';
import { readChosen } from '../read';

/** What people type where a market lists nothing. */
const PLACEHOLDERS: Readonly<Record<string, string>> = { address: 'A town' };

/** A long list of choices is only in the way. */
const FEW: Readonly<Record<string, number>> = { 'single-choice': 6 };

/** Beside the search results, for types a market lists the words of. */
@Component({
  selector: 'field-choices-filter',
  imports: [Choices],
  template: `
    <field-choices
      [label]="attribute().label"
      [options]="attribute().options"
      [placeholder]="placeholder()"
      [few]="few()"
      [value]="value()"
      (chosen)="valueChange.emit($event)"
    />
  `,
})
export class ChoicesFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly placeholder = computed(
    () => PLACEHOLDERS[this.attribute().type] ?? '',
  );
  protected readonly few = computed(
    () => FEW[this.attribute().type] ?? Infinity,
  );
}
