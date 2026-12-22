import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';

/** A look for links. Works next to `href` and `routerLink`. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- only a real <a> can be opened in a new tab, copied and followed by search engines
  selector: 'a[dsLink]',
  imports: [Icon],
  template: `<ng-content />
    @if (newTabLabel(); as label) {
      <ds-icon name="external-link" [label]="label" />
    }`,
  styleUrl: './link.scss',
  host: {
    '[class]': 'look()',
    '[attr.target]': 'newTabLabel() ? "_blank" : null',
    '[attr.rel]': 'newTabLabel() ? "noopener" : null',
  },
})
export class Link {
  /** `standalone` is for a link that isn't part of a sentence. */
  readonly look = input<'inline' | 'standalone' | 'quiet'>('inline');
  /** Opens a new tab, and says so with this text, such as "opens in a new tab". */
  readonly newTabLabel = input<string>();
}
