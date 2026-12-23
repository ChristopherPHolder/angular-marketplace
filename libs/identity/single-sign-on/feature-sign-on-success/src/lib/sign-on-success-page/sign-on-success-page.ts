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
import { SingleSignOnStore } from '@marketplace/identity/single-sign-on/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'setup', label: 'Being set up' },
  { status: 'connected', label: 'Connected' },
  { status: 'failing', label: 'Has problems' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/single-sign-on',
    label: 'Identity providers',
    hint: 'Directories people may sign in through.',
  },
  {
    path: 'identity/single-sign-on/add-an-identity-provider',
    label: 'Add an identity provider',
    hint: 'Let a company use its own sign-in.',
  },
  {
    path: 'identity/single-sign-on/map-sign-on-claims',
    label: 'Map sign-on claims',
    hint: 'Turn what the provider says into name, mail and role.',
  },
];

/** How often it works and why it fails. */
@Component({
  selector: 'identity-sign-on-success-page',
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
  templateUrl: './sign-on-success-page.html',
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
export class SignOnSuccessPage {
  private readonly store = inject(SingleSignOnStore);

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
      title: 'Sign-on success',
      description: 'How often it works and why it fails.',
      isPrivate: true,
    }));
  }
}
