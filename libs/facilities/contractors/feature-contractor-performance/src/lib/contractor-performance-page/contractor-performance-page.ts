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
import { ContractorsStore } from '@marketplace/facilities/contractors/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'proposed', label: 'Proposed' },
  { status: 'approved', label: 'Approved' },
  { status: 'paused', label: 'Paused' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'facilities/contractors',
    label: 'Contractors',
    hint: 'Who we can call, and for what.',
  },
  {
    path: 'facilities/contractors/approve-a-contractor',
    label: 'Approve a contractor',
    hint: 'Check insurance and papers before the first job.',
  },
  {
    path: 'facilities/contractors/book-a-contractor',
    label: 'Book a contractor',
    hint: 'Ask a firm to come for a job.',
  },
];

/** Who comes on time and fixes it first. */
@Component({
  selector: 'facilities-contractor-performance-page',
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
  templateUrl: './contractor-performance-page.html',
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
export class ContractorPerformancePage {
  private readonly store = inject(ContractorsStore);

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
      title: 'Contractor performance',
      description: 'Who comes on time and fixes it first.',
      isPrivate: true,
    }));
  }
}
