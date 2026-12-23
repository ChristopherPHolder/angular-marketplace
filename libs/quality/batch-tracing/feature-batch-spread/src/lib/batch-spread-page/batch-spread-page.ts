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
import { StockMovementRow } from '@marketplace/entities/stock-movement/ui';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'done', label: 'Done' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quality/batch-tracing',
    label: 'Batches',
    hint: 'Movements of batches in and out.',
  },
  {
    path: 'quality/batch-tracing/register-a-batch',
    label: 'Register a batch',
    hint: 'Give incoming goods a number you can follow.',
  },
  {
    path: 'quality/batch-tracing/quarantine-a-batch',
    label: 'Quarantine a batch',
    hint: 'Stop every piece of a batch from being sold.',
  },
];

/** Which shops and buyers a batch reached. */
@Component({
  selector: 'quality-batch-spread-page',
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
    StockMovementRow,
    TextPipe,
  ],
  templateUrl: './batch-spread-page.html',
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
export class BatchSpreadPage {
  private readonly store = inject(BatchTracingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    done: this.store.count({ status: 'done' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Batch spread',
      description: 'Which shops and buyers a batch reached.',
      isPrivate: true,
    }));
  }
}
