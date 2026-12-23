import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Till } from '@marketplace/entities/till/model';
import { TillTitlePipe } from '@marketplace/entities/till/ui';

/** Tells one of the tills from the others. */
@Component({
  selector: 'stores-tills-page-item',
  imports: [Icon, MarketLink, TillTitlePipe],
  template: `<span class="mark"><ds-icon name="wallet" [size]="20" /></span>
    <div>
      <a class="title" [coreMarketLink]="'stores/tills/till/' + till().id">{{
        till() | tillTitle
      }}</a>
      <small>
        <span>{{ till().storeName }}</span>
        @if (till().userId) {
          <span>{{ till().userName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class TillsPageItem {
  readonly till = input.required<Till>();
}
