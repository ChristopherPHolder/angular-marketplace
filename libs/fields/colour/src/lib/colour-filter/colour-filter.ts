import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { toggleItem } from '@marketplace/toolkit/collections';
import { COLOUR_NAMES } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour beside the search results. */
@Component({
  selector: 'field-colour-filter',
  imports: [ColourDot, TextPipe],
  template: `
    @for (colour of colours(); track colour) {
      <label>
        <input
          type="checkbox"
          [checked]="value().includes(colour)"
          (change)="toggle(colour)"
        />
        <field-colour-dot [colour]="colour" />
        {{ colour | text }}
      </label>
    }
  `,
  styleUrl: './colour-filter.scss',
})
export class ColourFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly colours = computed(
    () => this.attribute().options ?? COLOUR_NAMES,
  );

  protected toggle(colour: string): void {
    const chosen = toggleItem(this.value(), colour);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
