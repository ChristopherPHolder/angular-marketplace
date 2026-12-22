import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readColour } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Only the dots: a card has no room for "Burgundy, Turquoise and Beige". */
@Component({
  selector: 'field-colour-card-label',
  imports: [ColourDot, TextPipe],
  template: `
    @for (colour of value()?.slice(0, 4); track colour) {
      <span role="img" [attr.aria-label]="colour | text"
        ><field-colour-dot [colour]="colour"
      /></span>
    }
    @if ((value()?.length ?? 0) > 4) {
      +{{ value()!.length - 4 }}
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--space);
    }
  `,
})
export class ColourCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readColour,
  });
}
