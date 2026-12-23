import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { WebLink, readLink } from '../link';
import { LinkTextPipe } from '../link-text-pipe';

/** Link on a card, where there is room for a few letters. */
@Component({
  selector: 'field-link-card-label',
  imports: [LinkTextPipe],
  template: ` {{ value() | linkText }} `,
})
export class LinkCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<WebLink | undefined, unknown>(undefined, {
    transform: readLink,
  });
}
