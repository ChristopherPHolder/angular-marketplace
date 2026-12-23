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
import { PlanRow } from '@marketplace/entities/plan/ui';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/slots',
    label: 'Promotional slots',
    hint: 'What is booked, what is free, and until when.',
  },
  {
    path: 'merchandising/slots/book-a-slot',
    label: 'Book a slot',
    hint: 'Take a place on the storefront for your promotion.',
  },
  {
    path: 'merchandising/slots/price-a-slot',
    label: 'Price a slot',
    hint: 'Say what a place costs per day.',
  },
];

/** What each place earned for every day it was booked. */
@Component({
  selector: 'merchandising-slot-yield-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PlanRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './slot-yield-page.html',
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
export class SlotYieldPage {
  private readonly store = inject(SlotsStore);

  protected readonly plans = this.store.plans(() => REQUEST);
  protected readonly total = computed(() =>
    this.plans.hasValue() ? this.plans.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Slot yield',
      description: 'What each place earned for every day it was booked.',
      isPrivate: true,
    }));
  }
}
