import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Link } from '@marketplace/design-system/link';
import { WebLink, readLink } from '../link';
import { LinkTextPipe } from '../link-text-pipe';

/** Link in a table, one line high. */
@Component({
  selector: 'field-link-table-cell',
  imports: [Link, LinkTextPipe],
  template: `
    @if (value(); as link) {
      <a dsLink look="quiet" rel="noopener nofollow ugc" [href]="link.url">{{
        link | linkText
      }}</a>
    }
  `,
})
export class LinkTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<WebLink | undefined, unknown>(undefined, {
    transform: readLink,
  });
}
