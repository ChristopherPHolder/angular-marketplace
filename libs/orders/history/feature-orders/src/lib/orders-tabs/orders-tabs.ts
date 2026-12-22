import { Component, inject, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { HistoryStore } from '@marketplace/orders/history/data-access';

/** Orders by what somebody still waits for. The value is a filter for `status`. */
const TABS = [
  { status: '', label: 'All' },
  { status: 'placed', label: 'To pay' },
  { status: 'paid,preparing,ready,shipped', label: 'On the way' },
  { status: 'delivered', label: 'Delivered' },
  { status: 'returned,cancelled', label: 'Called off' },
] as const;

/** Narrows the orders down, and says how many there are of each. */
@Component({
  selector: 'orders-orders-tabs',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control [label]="'Status' | text" [(value)]="status">
    @for (tab of tabs; track tab.status) {
      <ds-segmented-option [value]="tab.status"
        >{{ tab.label | text }}
        @if (tab.count(); as count) {
          <span class="count">{{ count }}</span>
        }
      </ds-segmented-option>
    }
  </ds-segmented-control>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 100%;
      overflow-x: auto;
      scrollbar-width: thin;
    }
    .count {
      margin-inline-start: var(--space);
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class OrdersTabs {
  private readonly store = inject(HistoryStore);

  readonly status = model('');

  protected readonly tabs = TABS.map((tab) => ({
    ...tab,
    count: this.store.count(tab.status ? { status: tab.status } : {}),
  }));
}
