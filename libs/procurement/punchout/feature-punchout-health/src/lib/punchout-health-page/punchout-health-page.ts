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
import { PunchoutStore } from '@marketplace/procurement/punchout/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'setup', label: 'Being set up' },
  { status: 'connected', label: 'Connected' },
  { status: 'failing', label: 'Has problems' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'procurement/punchout',
    label: 'Punchout sessions',
    hint: 'Each visit from a buying system, and how it ended.',
  },
  {
    path: 'procurement/punchout/connect-a-buying-system',
    label: 'Connect a buying system',
    hint: 'The addresses and names both sides have to agree on.',
  },
  {
    path: 'procurement/punchout/map-buyer-fields',
    label: 'Map buyer fields',
    hint: 'Match the names your system uses to ours.',
  },
];

/** Transfers that worked, and those that did not. */
@Component({
  selector: 'procurement-punchout-health-page',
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
  templateUrl: './punchout-health-page.html',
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
export class PunchoutHealthPage {
  private readonly store = inject(PunchoutStore);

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
      title: 'Punchout health',
      description: 'Transfers that worked, and those that did not.',
      isPrivate: true,
    }));
  }
}
