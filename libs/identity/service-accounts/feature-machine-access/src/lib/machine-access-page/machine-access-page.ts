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
import { ApiKeyRow } from '@marketplace/entities/api-key/ui';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'active', label: 'Active' },
  { status: 'revoked', label: 'Revoked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/service-accounts',
    label: 'Service accounts',
    hint: 'Keys used by programs.',
  },
  {
    path: 'identity/service-accounts/create-a-service-account',
    label: 'Create a service account',
    hint: 'A program gets its own key, with a human owner.',
  },
  {
    path: 'identity/service-accounts/rotate-a-secret',
    label: 'Rotate a secret',
    hint: 'Change secrets on a schedule, not after a leak.',
  },
];

/** What machines may do and how much they use it. */
@Component({
  selector: 'identity-machine-access-page',
  imports: [
    ApiKeyRow,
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
  templateUrl: './machine-access-page.html',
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
export class MachineAccessPage {
  private readonly store = inject(ServiceAccountsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    active: this.store.count({ status: 'active' }),
    revoked: this.store.count({ status: 'revoked' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Machine access',
      description: 'What machines may do and how much they use it.',
      isPrivate: true,
    }));
  }
}
