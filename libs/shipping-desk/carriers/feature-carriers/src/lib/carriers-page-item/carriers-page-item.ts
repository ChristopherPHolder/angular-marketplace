import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Contract } from '@marketplace/entities/contract/model';
import { ContractTitlePipe } from '@marketplace/entities/contract/ui';

/** Tells one of the contracts from the others. */
@Component({
  selector: 'shipping-desk-carriers-page-item',
  imports: [ContractTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="file" [size]="20" /></span>
    <div>
      <strong>{{ contract() | contractTitle }}</strong>
      <small>
        <span>{{ contract().companyName }}</span>
        <span>{{ contract().ownerName }}</span>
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
export class CarriersPageItem {
  readonly contract = input.required<Contract>();
}
