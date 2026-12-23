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
import { RoleRow } from '@marketplace/entities/role/ui';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/role-catalog',
    label: 'Platform roles',
    hint: 'Every role and who holds it.',
  },
  {
    path: 'identity/role-catalog/create-a-platform-role',
    label: 'Create a platform role',
    hint: 'Give a job just what it needs.',
  },
  {
    path: 'identity/role-catalog/compare-two-roles',
    label: 'Compare two roles',
    hint: 'See what differs before you merge or delete.',
  },
];

/** Roles against permissions, side by side. */
@Component({
  selector: 'identity-permission-matrix-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RoleRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './permission-matrix-page.html',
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
export class PermissionMatrixPage {
  private readonly store = inject(RoleCatalogStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    active: this.store.count({ status: 'active' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Permission matrix',
      description: 'Roles against permissions, side by side.',
      isPrivate: true,
    }));
  }
}
