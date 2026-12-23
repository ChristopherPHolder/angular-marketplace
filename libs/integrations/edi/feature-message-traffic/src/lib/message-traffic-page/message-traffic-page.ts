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
import { EdiStore } from '@marketplace/integrations/edi/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'final', label: 'Final' },
  { status: 'expired', label: 'Expired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/edi',
    label: 'Electronic documents',
    hint: 'Orders, notices and invoices sent to partners.',
  },
  {
    path: 'integrations/edi/onboard-a-trading-partner',
    label: 'Onboard a trading partner',
    hint: 'Agree on formats before real orders flow.',
  },
  {
    path: 'integrations/edi/map-a-document-type',
    label: 'Map a document type',
    hint: 'Tell us where each value sits in their format.',
  },
];

/** How many messages go each way and how many are refused. */
@Component({
  selector: 'integrations-message-traffic-page',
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
  templateUrl: './message-traffic-page.html',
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
export class MessageTrafficPage {
  private readonly store = inject(EdiStore);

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
      title: 'Message traffic',
      description: 'How many messages go each way and how many are refused.',
      isPrivate: true,
    }));
  }
}
