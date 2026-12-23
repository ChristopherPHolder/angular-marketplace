import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MarketCard } from '@marketplace/entities/market/ui';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Not open yet' },
  { status: 'live', label: 'Open' },
  { status: 'maintenance', label: 'Maintenance' },
  { status: 'closed', label: 'Closed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/expansion',
    label: 'Cross-market invitations',
    hint: 'Markets sellers can be invited into.',
  },
  {
    path: 'seller-relations/expansion/invite-a-seller-to-a-market',
    label: 'Invite a seller to a market',
    hint: 'Show a seller where else their goods would sell.',
  },
  {
    path: 'seller-relations/expansion/copy-listings-to-a-market',
    label: 'Copy listings to a market',
    hint: 'Save a seller from typing everything twice.',
  },
];

/** How sellers do in their second market. */
@Component({
  selector: 'seller-relations-expansion-results-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketCard,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './expansion-results-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class ExpansionResultsPage {
  private readonly store = inject(ExpansionStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    live: this.store.count({ status: 'live' }),
    maintenance: this.store.count({ status: 'maintenance' }),
    closed: this.store.count({ status: 'closed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Expansion results',
      description: 'How sellers do in their second market.',
      isPrivate: true,
    }));
  }
}
