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
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/reserves',
    label: 'Claim reserves',
    hint: 'What is set aside, claim by claim.',
  },
  {
    path: 'insurance/reserves/adjust-a-reserve',
    label: 'Adjust a reserve',
    hint: 'Keep the estimate honest as facts arrive.',
  },
  {
    path: 'insurance/reserves/close-a-reserve-period',
    label: 'Close a reserve period',
    hint: 'Freeze the figures for the books.',
  },
];

/** How early estimates compare with what was paid. */
@Component({
  selector: 'insurance-reserve-development-page',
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
  templateUrl: './reserve-development-page.html',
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
export class ReserveDevelopmentPage {
  private readonly store = inject(ReservesStore);

  protected readonly claims = this.store.claims(() => REQUEST);
  protected readonly total = computed(() =>
    this.claims.hasValue() ? this.claims.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Reserve development',
      description: 'How early estimates compare with what was paid.',
      isPrivate: true,
    }));
  }
}
