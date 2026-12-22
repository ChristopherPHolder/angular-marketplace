import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { WebLink, readLink } from '../link';
import { LinkTextPipe } from '../link-text-pipe';

/** Link next to other listings. */
@Component({
  selector: 'field-link-comparison-cell',
  imports: [LinkTextPipe],
  template: ` {{ value() | linkText }} `,
})
export class LinkComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<WebLink | undefined, unknown>(undefined, {
    transform: readLink,
  });
}
