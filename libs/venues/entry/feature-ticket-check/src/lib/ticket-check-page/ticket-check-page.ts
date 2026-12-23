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
import { TicketRow } from '@marketplace/entities/ticket/ui';
import { EntryStore } from '@marketplace/venues/entry/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'reserved', label: 'Held for a moment' },
  { status: 'valid', label: 'Valid' },
  { status: 'offered', label: 'For resale' },
  { status: 'inside', label: 'Inside' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'venues/entry/entry-gates',
    label: 'Entry gates',
    hint: 'How quickly people get in, and where they wait.',
  },
];

/** Scan or type a code. It works without a connection too. */
@Component({
  selector: 'venues-ticket-check-page',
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
    TextPipe,
    TicketRow,
  ],
  templateUrl: './ticket-check-page.html',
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
export class TicketCheckPage {
  private readonly store = inject(EntryStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    reserved: this.store.count({ status: 'reserved' }),
    valid: this.store.count({ status: 'valid' }),
    offered: this.store.count({ status: 'offered' }),
    inside: this.store.count({ status: 'inside' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Ticket check',
      description: 'Scan or type a code. It works without a connection too.',
      isPrivate: true,
    }));
  }
}
