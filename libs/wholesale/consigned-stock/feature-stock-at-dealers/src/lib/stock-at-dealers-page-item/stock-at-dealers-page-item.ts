import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Consignment } from '@marketplace/entities/consignment/model';
import { ConsignmentTitlePipe } from '@marketplace/entities/consignment/ui';

/** Tells one of the consignments from the others. */
@Component({
  selector: 'wholesale-stock-at-dealers-page-item',
  imports: [ConsignmentTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="package" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'wholesale/consigned-stock/dealer-consignment/' + consignment().id
        "
        >{{ consignment() | consignmentTitle }}</a
      >
      <small>
        <span>{{ consignment().consignorName }}</span>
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
export class StockAtDealersPageItem {
  readonly consignment = input.required<Consignment>();
}
