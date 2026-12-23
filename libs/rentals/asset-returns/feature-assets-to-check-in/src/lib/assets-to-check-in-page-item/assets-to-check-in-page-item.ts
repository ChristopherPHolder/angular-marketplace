import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rental } from '@marketplace/entities/rental/model';
import { RentalTitlePipe } from '@marketplace/entities/rental/ui';

/** Tells one of the rentals from the others. */
@Component({
  selector: 'rentals-assets-to-check-in-page-item',
  imports: [Icon, MarketLink, RentalTitlePipe],
  template: `<span class="mark"><ds-icon name="calendar" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'rentals/asset-returns/check-in-record/' + rental().id
        "
        >{{ rental() | rentalTitle }}</a
      >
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
  `,
})
export class AssetsToCheckInPageItem {
  readonly rental = input.required<Rental>();
}
