import { Component, inject, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  LISTING_STATUSES,
  ListingStatus,
} from '@marketplace/entities/listing/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** What a seller works with. What is over is in the archive. */
const SHOWN: readonly ListingStatus[] = [
  'live',
  'reserved',
  'paused',
  'review',
  'rejected',
  'draft',
];

/** How many listings there are of each kind, and a way to see only those. */
@Component({
  selector: 'selling-inventory-tabs',
  imports: [TextPipe],
  template: `<ul [attr.aria-label]="'Status' | text">
    <li>
      <button
        type="button"
        [attr.aria-pressed]="!status()"
        (click)="status.set('')"
      >
        {{ 'All' | text }}
      </button>
    </li>
    @for (tab of tabs; track tab.value) {
      <li>
        <button
          type="button"
          [attr.aria-pressed]="status() === tab.value"
          (click)="status.set(tab.value)"
        >
          {{ tab.label | text }}
          @if (tab.count(); as count) {
            <span>{{ count }}</span>
          }
        </button>
      </li>
    }
  </ul>`,
  styleUrl: './inventory-tabs.scss',
})
export class InventoryTabs {
  private readonly store = inject(InventoryStore);

  /** An empty text for all of them. */
  readonly status = model('');

  protected readonly tabs = SHOWN.flatMap((value) =>
    LISTING_STATUSES.filter((one) => one.value === value).map(({ label }) => ({
      value,
      label,
      count: this.store.count({ status: value }),
    })),
  );
}
