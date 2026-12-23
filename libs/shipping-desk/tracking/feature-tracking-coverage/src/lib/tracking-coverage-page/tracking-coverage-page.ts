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
import { TrackingStore } from '@marketplace/shipping-desk/tracking/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/tracking',
    label: 'Tracking events',
    hint: 'Scans and messages from carriers.',
  },
  {
    path: 'shipping-desk/tracking/report-a-tracking-fault',
    label: 'Report a tracking fault',
    hint: 'When the scan says one thing and the doorstep another.',
  },
  {
    path: 'shipping-desk/tracking/design-tracking-messages',
    label: 'Design tracking messages',
    hint: 'Say where the parcel is, in our voice.',
  },
];

/** Parcels with scans against parcels gone quiet. */
@Component({
  selector: 'shipping-desk-tracking-coverage-page',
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
  templateUrl: './tracking-coverage-page.html',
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
export class TrackingCoveragePage {
  private readonly store = inject(TrackingStore);

  protected readonly shipments = this.store.shipments(() => REQUEST);
  protected readonly total = computed(() =>
    this.shipments.hasValue() ? this.shipments.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Tracking coverage',
      description: 'Parcels with scans against parcels gone quiet.',
      isPrivate: true,
    }));
  }
}
