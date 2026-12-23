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
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/customs-papers',
    label: 'Customs documents',
    hint: 'Declarations and invoices for the border.',
  },
  {
    path: 'shipping-desk/customs-papers/prepare-a-declaration',
    label: 'Prepare a declaration',
    hint: 'Fill in once what the border will ask.',
  },
  {
    path: 'shipping-desk/customs-papers/add-commodity-codes',
    label: 'Add commodity codes',
    hint: 'The right code now saves a held parcel later.',
  },
];

/** Days at the border by country. */
@Component({
  selector: 'shipping-desk-clearance-time-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ShipmentRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './clearance-time-page.html',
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
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class ClearanceTimePage {
  private readonly store = inject(CustomsPapersStore);

  protected readonly shipments = this.store.shipments(() => REQUEST);
  protected readonly total = computed(() =>
    this.shipments.hasValue() ? this.shipments.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Clearance time',
      description: 'Days at the border by country.',
      isPrivate: true,
    }));
  }
}
