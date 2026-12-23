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
import { UnitsStore } from '@marketplace/organization/units/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'prospect', label: 'Nothing agreed yet' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Quiet for now' },
  { status: 'ended', label: 'Ended' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'organization/units',
    label: 'Business units',
    hint: 'Every unit, its manager and its address.',
  },
  {
    path: 'organization/units/add-a-business-unit',
    label: 'Add a business unit',
    hint: 'Create a department, site or cost centre.',
  },
  {
    path: 'organization/units/move-a-unit',
    label: 'Move a unit',
    hint: 'Place a unit under a different parent.',
  },
];

/** How the units sit under each other. */
@Component({
  selector: 'organization-organization-chart-page',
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
  templateUrl: './organization-chart-page.html',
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
export class OrganizationChartPage {
  private readonly store = inject(UnitsStore);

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
      title: 'Organization chart',
      description: 'How the units sit under each other.',
      isPrivate: true,
    }));
  }
}
