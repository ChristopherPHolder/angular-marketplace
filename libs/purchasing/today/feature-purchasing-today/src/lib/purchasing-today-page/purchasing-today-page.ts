import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { TodayStore } from '@marketplace/purchasing/today/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'waiting', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'ordered', label: 'Ordered' },
] as const;

/** Orders to approve, deliveries that are late and bills that wait. */
@Component({
  selector: 'purchasing-purchasing-today-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PurchaseOrderRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './purchasing-today-page.html',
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
export class PurchasingTodayPage {
  private readonly store = inject(TodayStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    waiting: this.store.count({ status: 'waiting' }),
    approved: this.store.count({ status: 'approved' }),
    ordered: this.store.count({ status: 'ordered' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Purchasing today',
      description:
        'Orders to approve, deliveries that are late and bills that wait.',
      isPrivate: true,
    }));
  }
}
