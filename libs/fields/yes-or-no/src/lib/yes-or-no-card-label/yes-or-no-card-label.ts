import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { readYesOrNo } from '../yes-or-no';

/** A card says "Balcony" or "No balcony": a lonely "Yes" means nothing there. */
@Component({
  selector: 'field-yes-or-no-card-label',
  imports: [Icon, TextPipe],
  template: `
    @if (value()) {
      <ds-icon name="check" [label]="'Yes' | text" />
      <span aria-hidden="true">{{ attribute().label | text }}</span>
    } @else if (value() === false) {
      {{
        'No {thing}' | text: { thing: (attribute().label | text).toLowerCase() }
      }}
    }
  `,
  styles: `
    ds-icon {
      margin-inline-end: var(--space);
      color: var(--color-success);
    }
  `,
})
export class YesOrNoCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean | undefined, unknown>(undefined, {
    transform: readYesOrNo,
  });
}
