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
import { SupplierCollaborationStore } from '@marketplace/planning/supplier-collaboration/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'proposed', label: 'Proposed' },
  { status: 'approved', label: 'Approved' },
  { status: 'paused', label: 'Paused' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'planning/supplier-collaboration',
    label: 'Shared forecasts',
    hint: 'Suppliers and what we have shared.',
  },
  {
    path: 'planning/supplier-collaboration/share-a-forecast',
    label: 'Share a forecast',
    hint: 'Give a supplier a look ahead.',
  },
  {
    path: 'planning/supplier-collaboration/record-a-supplier-commitment',
    label: 'Record a supplier commitment',
    hint: 'Note what a supplier agreed to deliver.',
  },
];

/** How much of the need suppliers have promised. */
@Component({
  selector: 'planning-commitment-coverage-page',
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
  templateUrl: './commitment-coverage-page.html',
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
export class CommitmentCoveragePage {
  private readonly store = inject(SupplierCollaborationStore);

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
      title: 'Commitment coverage',
      description: 'How much of the need suppliers have promised.',
      isPrivate: true,
    }));
  }
}
