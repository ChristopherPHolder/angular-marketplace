import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readColour } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour next to other listings. */
@Component({
  selector: 'field-colour-comparison-cell',
  imports: [ColourDot, TextPipe],
  template: `
    @for (colour of value(); track colour) {
      <div><field-colour-dot [colour]="colour" /> {{ colour | text }}</div>
    }
  `,
})
export class ColourComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readColour,
  });
}
