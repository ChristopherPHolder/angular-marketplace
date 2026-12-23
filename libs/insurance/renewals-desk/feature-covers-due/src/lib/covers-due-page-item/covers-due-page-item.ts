import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Cover } from '@marketplace/entities/cover/model';
import { CoverTitlePipe } from '@marketplace/entities/cover/ui';

/** Tells one of the covers from the others. */
@Component({
  selector: 'insurance-covers-due-page-item',
  imports: [CoverTitlePipe, Icon, Link, MarketLink],
  template: `<span class="mark"><ds-icon name="shield" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'insurance/renewals-desk/renewal-offer/' + cover().id"
        >{{ cover() | coverTitle }}</a
      >
      <small>
        @if (cover().listingId) {
          <a dsLink [coreMarketLink]="'listing/details/' + cover().listingId">{{
            cover().listingName
          }}</a>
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
export class CoversDuePageItem {
  readonly cover = input.required<Cover>();
}
