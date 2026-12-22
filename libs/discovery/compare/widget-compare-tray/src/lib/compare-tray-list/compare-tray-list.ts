import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { CompareTrayCount } from '../compare-tray-count';

/** One line each, with the number at the end. */
@Component({
  selector: 'discovery-compare-tray-list',
  imports: [Icon, MarketLink, NumberPipe, TextPipe],
  template: `<ul>
    @for (one of counts(); track one.name) {
      <li>
        <a [coreMarketLink]="one.path"
          ><ds-icon [name]="one.icon" /> <span>{{ one.name | text }}</span>
          <strong>{{ one.count | number }}</strong>
          <ds-icon name="chevron-right"
        /></a>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: grid;
      grid-template-columns: auto 1fr auto auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      min-block-size: 44px;
      border-block-end: 1px solid var(--color-border);
      color: inherit;
      text-decoration: none;
    }
  `,
})
export class CompareTrayList {
  readonly counts = input.required<readonly CompareTrayCount[]>();
}
