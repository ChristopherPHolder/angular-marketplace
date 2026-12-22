import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readColour } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour on the page of a listing. */
@Component({
  selector: 'field-colour-display',
  imports: [ColourDot, TextPipe],
  template: `
    @for (colour of value(); track colour) {
      <span><field-colour-dot [colour]="colour" /> {{ colour | text }}</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-wrap: wrap;
      gap: var(--space) calc(var(--space) * 3);
    }
  `,
})
export class ColourDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readColour,
  });
}
