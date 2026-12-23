import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { StoragePlace } from '@marketplace/entities/storage-place/model';
import { StoragePlaceTitlePipe } from '@marketplace/entities/storage-place/ui';

/** Tells one of the storage places from the others. */
@Component({
  selector: 'warehouse-storage-places-page-item',
  imports: [Icon, MarketLink, StoragePlaceTitlePipe],
  template: `<span class="mark"><ds-icon name="grid" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'warehouse/places/storage-place/' + storagePlace().id"
        >{{ storagePlace() | storagePlaceTitle }}</a
      >
      <small>
        @if (storagePlace().storeId) {
          <span>{{ storagePlace().storeName }}</span>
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
export class StoragePlacesPageItem {
  readonly storagePlace = input.required<StoragePlace>();
}
