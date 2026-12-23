import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { OrderRow } from '@marketplace/entities/order/ui';
import { TodayStore } from '@marketplace/stores/today/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'placed', label: 'Ordered' },
  { status: 'paid', label: 'Paid' },
  { status: 'preparing', label: 'Being prepared' },
  { status: 'ready', label: 'Ready for pickup' },
] as const;

/** Sales so far, orders to hand over, and who has an appointment. */
@Component({
  selector: 'stores-store-today-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    OrderRow,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './store-today-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class StoreTodayPage {
  private readonly store = inject(TodayStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    placed: this.store.count({ status: 'placed' }),
    paid: this.store.count({ status: 'paid' }),
    preparing: this.store.count({ status: 'preparing' }),
    ready: this.store.count({ status: 'ready' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Store today',
      description:
        'Sales so far, orders to hand over, and who has an appointment.',
      isPrivate: true,
    }));
  }
}
