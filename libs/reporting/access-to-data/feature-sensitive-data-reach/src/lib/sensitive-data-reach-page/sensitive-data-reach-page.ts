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
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'active', label: 'In use' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'reporting/access-to-data',
    label: 'Report permissions',
    hint: 'Roles and the data they can see.',
  },
  {
    path: 'reporting/access-to-data/grant-report-access',
    label: 'Grant report access',
    hint: 'Open a report to someone who needs it.',
  },
  {
    path: 'reporting/access-to-data/mask-a-column',
    label: 'Mask a column',
    hint: 'Show the total without showing the person.',
  },
];

/** How many people can see personal or financial data. */
@Component({
  selector: 'reporting-sensitive-data-reach-page',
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
  templateUrl: './sensitive-data-reach-page.html',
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
export class SensitiveDataReachPage {
  private readonly store = inject(AccessToDataStore);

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
      title: 'Sensitive data reach',
      description: 'How many people can see personal or financial data.',
      isPrivate: true,
    }));
  }
}
