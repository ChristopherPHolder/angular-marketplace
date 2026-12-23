import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { SupplierPortalStore } from '@marketplace/sourcing/supplier-portal/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'sourcing/supplier-portal',
    label: 'Orders from buyers',
    hint: 'Purchase orders sent to you, newest first.',
  },
  {
    path: 'sourcing/supplier-portal/confirm-a-buyer-order',
    label: 'Confirm a buyer order',
    hint: 'Accept the order, or say what you can change.',
  },
  {
    path: 'sourcing/supplier-portal/announce-a-shipment',
    label: 'Announce a shipment',
    hint: 'Say what you sent and when it arrives.',
  },
];

/** Your open orders, payments and requests. */
@Component({
  selector: 'sourcing-supplier-overview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    SupplierRow,
    TextPipe,
  ],
  templateUrl: './supplier-overview-page.html',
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
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class SupplierOverviewPage {
  private readonly store = inject(SupplierPortalStore);

  protected readonly suppliers = this.store.suppliers(() => REQUEST);
  protected readonly total = computed(() =>
    this.suppliers.hasValue() ? this.suppliers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Supplier overview',
      description: 'Your open orders, payments and requests.',
      isPrivate: true,
    }));
  }
}
