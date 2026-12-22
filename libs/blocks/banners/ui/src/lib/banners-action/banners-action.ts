import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button, ButtonVariant } from '@marketplace/design-system/button';

/**
 * The button a block leads to: a page in this market, or an address elsewhere.
 */
@Component({
  selector: 'blocks-banners-action',
  imports: [Button, MarketLink, TextPipe],
  template: `@if (label() && link()) {
    @if (isElsewhere()) {
      <a
        dsButton
        [variant]="variant()"
        [href]="link()"
        target="_blank"
        rel="noopener"
        >{{ label() | text }}</a
      >
    } @else {
      <a dsButton [variant]="variant()" [coreMarketLink]="link()">{{
        label() | text
      }}</a>
    }
  }`,
})
export class BannersAction {
  readonly label = input('');
  readonly link = input('');
  readonly variant = input<ButtonVariant>('primary');

  protected readonly isElsewhere = computed(() => /^https?:/.test(this.link()));
}
