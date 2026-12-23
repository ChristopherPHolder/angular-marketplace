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
import { RolesStore } from '@marketplace/organization/roles/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'organization/roles',
    label: 'Company roles',
    hint: 'Every role and how many people have it.',
  },
  {
    path: 'organization/roles/create-a-company-role',
    label: 'Create a company role',
    hint: 'Combine rights into one name that fits your company.',
  },
  {
    path: 'organization/roles/assign-a-role-in-bulk',
    label: 'Assign a role in bulk',
    hint: 'Give many people the same role in one go.',
  },
];

/** Which rights are held by nobody or by too many. */
@Component({
  selector: 'organization-permission-coverage-page',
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
  templateUrl: './permission-coverage-page.html',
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
export class PermissionCoveragePage {
  private readonly store = inject(RolesStore);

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
      title: 'Permission coverage',
      description: 'Which rights are held by nobody or by too many.',
      isPrivate: true,
    }));
  }
}
