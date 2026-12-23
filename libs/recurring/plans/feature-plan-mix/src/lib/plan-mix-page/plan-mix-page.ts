import { Component, inject } from '@angular/core';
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
import { PlansStore } from '@marketplace/recurring/plans/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'offered', label: 'On offer' },
  { status: 'retired', label: 'No longer offered' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'recurring/plans',
    label: 'Subscription plans',
    hint: 'Plans on sale, their price and subscribers.',
  },
  {
    path: 'recurring/plans/design-a-plan',
    label: 'Design a plan',
    hint: 'Set the price, period and what is included.',
  },
  {
    path: 'recurring/plans/compare-plan-changes',
    label: 'Compare plan changes',
    hint: 'See the effect before you change a plan.',
  },
];

/** Which plans people choose. */
@Component({
  selector: 'recurring-plan-mix-page',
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
  templateUrl: './plan-mix-page.html',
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
export class PlanMixPage {
  private readonly store = inject(PlansStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    offered: this.store.count({ status: 'offered' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Plan mix',
      description: 'Which plans people choose.',
      isPrivate: true,
    }));
  }
}
