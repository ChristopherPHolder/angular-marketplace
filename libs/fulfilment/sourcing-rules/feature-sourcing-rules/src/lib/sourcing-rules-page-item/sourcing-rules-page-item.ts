import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { Store } from '@marketplace/entities/store/model';
import { StoreTitlePipe } from '@marketplace/entities/store/ui';

/** Tells one of the stores from the others. */
@Component({
  selector: 'fulfilment-sourcing-rules-page-item',
  imports: [Image, StoreTitlePipe],
  template: `<ds-image [src]="shop().picture?.src" alt="" />
    <div>
      <strong>{{ shop() | storeTitle }}</strong>
      <small>
        <span>{{ shop().managerName }}</span>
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
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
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
export class SourcingRulesPageItem {
  readonly shop = input.required<Store>();
}
