import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { DutiesStore } from '@marketplace/cross-border/duties/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CategoryRow } from '@marketplace/entities/category/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/duties',
    label: 'Duty rates',
    hint: 'Rates by category and country.',
  },
  {
    path: 'cross-border/duties/add-a-duty-rate',
    label: 'Add a duty rate',
    hint: 'Enter a rate with where you found it.',
  },
  {
    path: 'cross-border/duties/simulate-a-landed-cost',
    label: 'Simulate a landed cost',
    hint: 'Price, postage, duty and tax in one figure.',
  },
];

/** What goods cost the buyer once everything is added. */
@Component({
  selector: 'cross-border-landed-cost-page',
  imports: [
    CategoryRow,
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
  templateUrl: './landed-cost-page.html',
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
export class LandedCostPage {
  private readonly store = inject(DutiesStore);

  protected readonly categories = this.store.categories(() => REQUEST);
  protected readonly total = computed(() =>
    this.categories.hasValue() ? this.categories.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Landed cost',
      description: 'What goods cost the buyer once everything is added.',
      isPrivate: true,
    }));
  }
}
