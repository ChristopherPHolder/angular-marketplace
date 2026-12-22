import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { CompareTrayCount } from '../compare-tray-count';
import { CompareTrayOptions } from '../compare-tray-options';

/** All of them beside each other, along the bottom edge. */
@Component({
  selector: 'discovery-compare-tray-bar',
  imports: [Icon, MarketLink, NumberPipe, TextPipe],
  template: `<nav [attr.aria-label]="options().title | text">
    @for (one of counts(); track one.name) {
      <a [coreMarketLink]="one.path"
        ><ds-icon [name]="one.icon" /> {{ one.name | text }}
        <b>{{ one.count | number }}</b></a
      >
    }
  </nav>`,
  styles: `
    :host {
      position: sticky;
      inset-block-end: 0;
      z-index: 1;
      display: block;
    }
    nav {
      display: flex;
      justify-content: space-around;
      gap: calc(var(--space) * 2);
      padding: calc(var(--space) * 2);
      border-block-start: 1px solid var(--color-border);
      background: var(--color-surface);
    }
    a {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: var(--space);
      min-block-size: 44px;
      color: inherit;
      font-size: 0.875rem;
      text-decoration: none;
    }
    b {
      min-inline-size: 1.5rem;
      padding-inline: var(--space);
      border-radius: 99px;
      background: var(--color-primary);
      color: var(--color-on-primary);
      text-align: center;
    }
  `,
})
export class CompareTrayBar {
  readonly options = input.required<CompareTrayOptions>();
  readonly counts = input.required<readonly CompareTrayCount[]>();
}
