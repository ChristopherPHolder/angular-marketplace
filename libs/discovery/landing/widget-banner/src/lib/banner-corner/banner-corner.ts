import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { BannerOptions } from '../banner-options';

/** Small, in the lower corner, until somebody closes it. */
@Component({
  selector: 'discovery-banner-corner',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `<div class="corner" role="status">
    <strong>{{ options().title | text }}</strong>
    <p>{{ options().text | text }}</p>
    <a dsButton size="small" [coreMarketLink]="options().path">{{
      options().link | text
    }}</a>
    @if (options().canClose) {
      <button
        type="button"
        dsButton
        variant="ghost"
        size="small"
        iconOnly
        [attr.aria-label]="'Close' | text"
        (click)="closed.emit()"
      >
        <ds-icon name="close" />
      </button>
    }
  </div>`,
  styles: `
    .corner {
      position: fixed;
      inset-block-end: calc(var(--space) * 4);
      inset-inline-end: calc(var(--space) * 4);
      z-index: 2;
      inline-size: min(22rem, 100vw - 2rem);
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: var(--shadow);
    }
    p {
      margin: var(--space) 0 calc(var(--space) * 3);
    }
    strong {
      display: block;
      padding-inline-end: calc(var(--space) * 10);
    }
    .corner > button {
      position: absolute;
      inset-block-start: calc(var(--space) * 1);
      inset-inline-end: calc(var(--space) * 1);
    }
  `,
})
export class BannerCorner {
  readonly options = input.required<BannerOptions>();
  readonly closed = output<void>();
}
