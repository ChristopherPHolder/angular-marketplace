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
import { AppRow } from '@marketplace/entities/app/ui';
import { ConnectorCatalogStore } from '@marketplace/integrations/connector-catalog/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'In the store' },
  { status: 'rejected', label: 'Sent back' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/connector-catalog',
    label: 'Available connectors',
    hint: 'Connectors for shipping, accounting and more.',
  },
  {
    path: 'integrations/connector-catalog/request-a-connector',
    label: 'Request a connector',
    hint: 'Tell us which system you miss.',
  },
  {
    path: 'integrations/connector-catalog/publish-a-connector',
    label: 'Publish a connector',
    hint: 'Share what you built with other sellers.',
  },
];

/** Which connectors are installed and kept. */
@Component({
  selector: 'integrations-connector-adoption-page',
  imports: [
    AppRow,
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
  templateUrl: './connector-adoption-page.html',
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
export class ConnectorAdoptionPage {
  private readonly store = inject(ConnectorCatalogStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    live: this.store.count({ status: 'live' }),
    rejected: this.store.count({ status: 'rejected' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Connector adoption',
      description: 'Which connectors are installed and kept.',
      isPrivate: true,
    }));
  }
}
