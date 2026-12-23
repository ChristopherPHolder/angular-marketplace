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
import { HomeStore } from '@marketplace/recurring/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/home',
    label: 'Subscriptions',
    hint: 'All subscriptions, their plan and next charge.',
  },
  {
    path: 'recurring/home/start-a-subscription',
    label: 'Start a subscription',
    hint: 'Sign a customer up to a plan.',
  },
  {
    path: 'recurring/home/change-a-subscription-in-bulk',
    label: 'Change a subscription in bulk',
    hint: 'Change many subscriptions at once.',
  },
];

/** Recurring revenue, new starts and departures. */
@Component({
  selector: 'recurring-recurring-overview-page',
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
  templateUrl: './recurring-overview-page.html',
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
export class RecurringOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly plans = this.store.plans(() => REQUEST);
  protected readonly total = computed(() =>
    this.plans.hasValue() ? this.plans.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Recurring overview',
      description: 'Recurring revenue, new starts and departures.',
      isPrivate: true,
    }));
  }
}
