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
import { CompanyRow } from '@marketplace/entities/company/ui';
import { DelegatedAdminStore } from '@marketplace/identity/delegated-admin/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'prospect', label: 'Nothing agreed yet' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Quiet for now' },
  { status: 'ended', label: 'Ended' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/delegated-admin',
    label: 'Delegated administrators',
    hint: 'Companies and who administers each.',
  },
  {
    path: 'identity/delegated-admin/appoint-an-administrator',
    label: 'Appoint an administrator',
    hint: 'Hand the daily account work to the customer.',
  },
  {
    path: 'identity/delegated-admin/limit-an-administrator',
    label: 'Limit an administrator',
    hint: 'Narrow what an administrator may do.',
  },
];

/** Companies with and without an administrator. */
@Component({
  selector: 'identity-delegation-coverage-page',
  imports: [
    CompanyRow,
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
  templateUrl: './delegation-coverage-page.html',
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
export class DelegationCoveragePage {
  private readonly store = inject(DelegatedAdminStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    prospect: this.store.count({ status: 'prospect' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
    ended: this.store.count({ status: 'ended' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Delegation coverage',
      description: 'Companies with and without an administrator.',
      isPrivate: true,
    }));
  }
}
