import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Link } from '@marketplace/design-system/link';
import { WebLink, readLink } from '../link';
import { LinkTextPipe } from '../link-text-pipe';

/** Link on the page of a listing. */
@Component({
  selector: 'field-link-display',
  imports: [Link, LinkTextPipe, TextPipe],
  template: `
    @if (value(); as link) {
      <!-- Sellers write these, so search engines don't count them. -->
      <a
        dsLink
        rel="noopener nofollow ugc"
        [href]="link.url"
        [newTabLabel]="'opens in a new tab' | text"
        >{{ link | linkText }}</a
      >
    }
  `,
  styles: `
    a {
      overflow-wrap: anywhere;
    }
  `,
})
export class LinkDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<WebLink | undefined, unknown>(undefined, {
    transform: readLink,
  });
}
