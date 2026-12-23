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
import { CarrierRow } from '@marketplace/entities/carrier/ui';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/rate-cards',
    label: 'Rate cards',
    hint: 'Price lists, current and coming.',
  },
  {
    path: 'shipping-desk/rate-cards/upload-a-rate-card',
    label: 'Upload a rate card',
    hint: 'Bring in a new price list without typing it.',
  },
  {
    path: 'shipping-desk/rate-cards/simulate-new-rates',
    label: 'Simulate new rates',
    hint: 'Know the bill before you sign.',
  },
];

/** The same parcel priced across carriers. */
@Component({
  selector: 'shipping-desk-rate-comparison-page',
  imports: [
    CarrierRow,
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
    TextPipe,
  ],
  templateUrl: './rate-comparison-page.html',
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
export class RateComparisonPage {
  private readonly store = inject(RateCardsStore);

  protected readonly carriers = this.store.carriers(() => REQUEST);
  protected readonly total = computed(() =>
    this.carriers.hasValue() ? this.carriers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Rate comparison',
      description: 'The same parcel priced across carriers.',
      isPrivate: true,
    }));
  }
}
