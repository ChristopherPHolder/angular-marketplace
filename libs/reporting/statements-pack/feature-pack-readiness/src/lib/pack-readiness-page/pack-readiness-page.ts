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
import { DocumentRow } from '@marketplace/entities/document/ui';
import { StatementsPackStore } from '@marketplace/reporting/statements-pack/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'final', label: 'Final' },
  { status: 'expired', label: 'Expired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'reporting/statements-pack',
    label: 'Board packs',
    hint: 'Packs in preparation and filed.',
  },
  {
    path: 'reporting/statements-pack/assemble-a-board-pack',
    label: 'Assemble a board pack',
    hint: 'Collect the figures and words for one meeting.',
  },
  {
    path: 'reporting/statements-pack/add-commentary',
    label: 'Add commentary',
    hint: 'Numbers need a sentence about why.',
  },
];

/** Which sections are missing or unchecked. */
@Component({
  selector: 'reporting-pack-readiness-page',
  imports: [
    DocumentRow,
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
  templateUrl: './pack-readiness-page.html',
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
export class PackReadinessPage {
  private readonly store = inject(StatementsPackStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    final: this.store.count({ status: 'final' }),
    expired: this.store.count({ status: 'expired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Pack readiness',
      description: 'Which sections are missing or unchecked.',
      isPrivate: true,
    }));
  }
}
