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
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { RefundDecisionsStore } from '@marketplace/returns-center/refund-decisions/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/refund-decisions',
    label: 'Pending refunds',
    hint: 'Money that waits for a decision.',
  },
  {
    path: 'returns-center/refund-decisions/approve-a-partial-refund',
    label: 'Approve a partial refund',
    hint: 'Give back part when part is the fair answer.',
  },
  {
    path: 'returns-center/refund-decisions/set-automatic-refunds',
    label: 'Set automatic refunds',
    hint: 'Spare people the wait where checking costs more.',
  },
];

/** What refunds cost, and how much was held back. */
@Component({
  selector: 'returns-center-refund-cost-page',
  imports: [
    ClaimRow,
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
  templateUrl: './refund-cost-page.html',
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
export class RefundCostPage {
  private readonly store = inject(RefundDecisionsStore);

  protected readonly claims = this.store.claims(() => REQUEST);
  protected readonly total = computed(() =>
    this.claims.hasValue() ? this.claims.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Refund cost',
      description: 'What refunds cost, and how much was held back.',
      isPrivate: true,
    }));
  }
}
