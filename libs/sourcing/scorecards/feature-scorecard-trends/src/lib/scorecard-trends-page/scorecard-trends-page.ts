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
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { ScorecardsStore } from '@marketplace/sourcing/scorecards/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'proposed', label: 'Proposed' },
  { status: 'approved', label: 'Approved' },
  { status: 'paused', label: 'Paused' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sourcing/scorecards',
    label: 'Supplier scorecards',
    hint: 'Scores for delivery, quality and price, best first.',
  },
  {
    path: 'sourcing/scorecards/rate-a-supplier',
    label: 'Rate a supplier',
    hint: 'Rate while the delivery is fresh in your memory.',
  },
  {
    path: 'sourcing/scorecards/plan-an-improvement',
    label: 'Plan an improvement',
    hint: 'Turn a weak score into dates and actions.',
  },
];

/** Which suppliers are getting better or worse. */
@Component({
  selector: 'sourcing-scorecard-trends-page',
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
  templateUrl: './scorecard-trends-page.html',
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
export class ScorecardTrendsPage {
  private readonly store = inject(ScorecardsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    proposed: this.store.count({ status: 'proposed' }),
    approved: this.store.count({ status: 'approved' }),
    paused: this.store.count({ status: 'paused' }),
    blocked: this.store.count({ status: 'blocked' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Scorecard trends',
      description: 'Which suppliers are getting better or worse.',
      isPrivate: true,
    }));
  }
}
