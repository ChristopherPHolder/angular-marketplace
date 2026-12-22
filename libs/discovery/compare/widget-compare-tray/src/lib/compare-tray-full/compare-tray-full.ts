import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { CompareTrayCount } from '../compare-tray-count';

/** A box for each, with its number large. */
@Component({
  selector: 'discovery-compare-tray-full',
  imports: [Icon, MarketLink, NumberPipe, TextPipe],
  template: `<div class="boxes">
    @for (one of counts(); track one.name) {
      <a [coreMarketLink]="one.path"
        ><ds-icon [name]="one.icon" />
        <strong>{{ one.count | number }}</strong>
        <span>{{ one.name | text }}</span></a
      >
    }
  </div>`,
  styles: `
    .boxes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    a {
      display: grid;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      text-decoration: none;
    }
    strong {
      font: 600 2rem / 1.2 var(--font-heading);
    }
    span {
      color: var(--color-text-muted);
    }
    @media (hover: hover) {
      a:hover {
        border-color: var(--color-primary);
      }
    }
  `,
})
export class CompareTrayFull {
  readonly counts = input.required<readonly CompareTrayCount[]>();
}
