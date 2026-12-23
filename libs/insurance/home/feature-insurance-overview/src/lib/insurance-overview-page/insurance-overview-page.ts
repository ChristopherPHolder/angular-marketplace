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
import { HomeStore } from '@marketplace/insurance/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/home',
    label: 'Policies sold',
    hint: 'Covers running, lapsed and cancelled.',
  },
  {
    path: 'insurance/home/issue-a-cover',
    label: 'Issue a cover',
    hint: 'Cover something sold outside the usual checkout.',
  },
  {
    path: 'insurance/home/cancel-covers-in-bulk',
    label: 'Cancel covers in bulk',
    hint: 'For a recalled product or a partner who left.',
  },
];

/** Covers sold, premiums earned and claims open. */
@Component({
  selector: 'insurance-insurance-overview-page',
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
  templateUrl: './insurance-overview-page.html',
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
export class InsuranceOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly claims = this.store.claims(() => REQUEST);
  protected readonly total = computed(() =>
    this.claims.hasValue() ? this.claims.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Insurance overview',
      description: 'Covers sold, premiums earned and claims open.',
      isPrivate: true,
    }));
  }
}
