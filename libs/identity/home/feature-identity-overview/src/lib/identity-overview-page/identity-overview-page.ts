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
import { UserRow } from '@marketplace/entities/user/ui';
import { HomeStore } from '@marketplace/identity/home/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'active', label: 'Active' },
  { status: 'invited', label: 'Invited' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'closed', label: 'Closed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/home',
    label: 'Accounts',
    hint: 'Everybody who can sign in.',
  },
  {
    path: 'identity/home/provision-an-account',
    label: 'Provision an account',
    hint: "For colleagues and partners who don't sign up themselves.",
  },
  {
    path: 'identity/home/deactivate-in-bulk',
    label: 'Deactivate in bulk',
    hint: 'Close many accounts when a team or contract ends.',
  },
];

/** Sign-ins, lockouts and accounts nobody uses. */
@Component({
  selector: 'identity-identity-overview-page',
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
    UserRow,
  ],
  templateUrl: './identity-overview-page.html',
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
export class IdentityOverviewPage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    active: this.store.count({ status: 'active' }),
    invited: this.store.count({ status: 'invited' }),
    blocked: this.store.count({ status: 'blocked' }),
    closed: this.store.count({ status: 'closed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Identity overview',
      description: 'Sign-ins, lockouts and accounts nobody uses.',
      isPrivate: true,
    }));
  }
}
