import { Component, inject } from '@angular/core';
import { MatchingStore } from '@marketplace/catalog-ops/matching/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ItemRow } from '@marketplace/entities/item/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'retired', label: 'No longer sold' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'catalog-ops/matching',
    label: 'Match candidates',
    hint: 'Offers that may match an existing product.',
  },
  {
    path: 'catalog-ops/matching/confirm-a-match',
    label: 'Confirm a match',
    hint: 'Say whether it is the same product.',
  },
  {
    path: 'catalog-ops/matching/propose-a-new-product',
    label: 'Propose a new product',
    hint: 'Nothing matches? Describe the new product.',
  },
];

/** How much is matched automatically. */
@Component({
  selector: 'catalog-ops-match-rate-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ItemRow,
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
  templateUrl: './match-rate-page.html',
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
export class MatchRatePage {
  private readonly store = inject(MatchingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    approved: this.store.count({ status: 'approved' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Match rate',
      description: 'How much is matched automatically.',
      isPrivate: true,
    }));
  }
}
