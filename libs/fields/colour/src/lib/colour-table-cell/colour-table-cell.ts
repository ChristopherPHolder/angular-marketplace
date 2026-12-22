import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readColour } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour in a table, one line high. */
@Component({
  selector: 'field-colour-table-cell',
  imports: [ColourDot, TextPipe],
  template: `
    @if (value(); as colours) {
      <field-colour-dot [colour]="colours[0]" /> {{ colours[0] | text }}
      @if (colours.length > 1) {
        +{{ colours.length - 1 }}
      }
    }
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class ColourTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readColour,
  });
}
