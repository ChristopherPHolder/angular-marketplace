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
import { RateCardRow } from '@marketplace/entities/rate-card/ui';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/zones',
    label: 'Shipping zones',
    hint: 'Areas, fees and delivery days.',
  },
  {
    path: 'shipping-desk/zones/define-a-zone',
    label: 'Define a zone',
    hint: 'Group postal codes that share a price.',
  },
  {
    path: 'shipping-desk/zones/exclude-an-address',
    label: 'Exclude an address',
    hint: 'For an island without a ferry or a road closed for months.',
  },
];

/** Where we deliver, and the gaps. */
@Component({
  selector: 'shipping-desk-zone-coverage-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RateCardRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './zone-coverage-page.html',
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
export class ZoneCoveragePage {
  private readonly store = inject(ZonesStore);

  protected readonly rateCards = this.store.rateCards(() => REQUEST);
  protected readonly total = computed(() =>
    this.rateCards.hasValue() ? this.rateCards.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Zone coverage',
      description: 'Where we deliver, and the gaps.',
      isPrivate: true,
    }));
  }
}
