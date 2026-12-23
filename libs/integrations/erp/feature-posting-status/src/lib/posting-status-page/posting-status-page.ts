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
import { SourceConnectionRow } from '@marketplace/entities/source-connection/ui';
import { ErpStore } from '@marketplace/integrations/erp/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'setup', label: 'Being set up' },
  { status: 'connected', label: 'Connected' },
  { status: 'failing', label: 'Has problems' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/erp',
    label: 'Ledger sync records',
    hint: 'The accounting connections and their state.',
  },
  {
    path: 'integrations/erp/configure-order-posting',
    label: 'Configure order posting',
    hint: 'Say when an order reaches the ledger.',
  },
  {
    path: 'integrations/erp/map-accounts-for-posting',
    label: 'Map accounts for posting',
    hint: 'Revenue, tax and fees each need their account.',
  },
];

/** What is posted, what waits and what doesn't add up. */
@Component({
  selector: 'integrations-posting-status-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    SourceConnectionRow,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './posting-status-page.html',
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
export class PostingStatusPage {
  private readonly store = inject(ErpStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    setup: this.store.count({ status: 'setup' }),
    connected: this.store.count({ status: 'connected' }),
    failing: this.store.count({ status: 'failing' }),
    off: this.store.count({ status: 'off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Posting status',
      description: 'What is posted, what waits and what doesn’t add up.',
      isPrivate: true,
    }));
  }
}
