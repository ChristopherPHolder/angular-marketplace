import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Bid } from '@marketplace/entities/bid/model';
import { BidTitlePipe } from '@marketplace/entities/bid/ui';

/** Tells one of the bids from the others. */
@Component({
  selector: 'saleroom-absentee-bids-page-item',
  imports: [BidTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="gavel" [size]="20" /></span>
    <div>
      <strong>{{ bid() | bidTitle }}</strong>
      <small>
        <span>{{ bid().bidderName }}</span>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class AbsenteeBidsPageItem {
  readonly bid = input.required<Bid>();
}
