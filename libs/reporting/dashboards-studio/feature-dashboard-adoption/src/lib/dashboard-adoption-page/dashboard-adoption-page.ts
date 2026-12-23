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
import { ReportRow } from '@marketplace/entities/report/ui';
import { DashboardsStudioStore } from '@marketplace/reporting/dashboards-studio/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'published', label: 'Published' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'reporting/dashboards-studio',
    label: 'Custom dashboards',
    hint: 'Dashboards you and your team built.',
  },
  {
    path: 'reporting/dashboards-studio/design-a-dashboard',
    label: 'Design a dashboard',
    hint: 'Choose what somebody should see first.',
  },
  {
    path: 'reporting/dashboards-studio/share-a-dashboard',
    label: 'Share a dashboard',
    hint: 'Give colleagues the same picture.',
  },
];

/** Who looks at which dashboard. */
@Component({
  selector: 'reporting-dashboard-adoption-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ReportRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './dashboard-adoption-page.html',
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
export class DashboardAdoptionPage {
  private readonly store = inject(DashboardsStudioStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    published: this.store.count({ status: 'published' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Dashboard adoption',
      description: 'Who looks at which dashboard.',
      isPrivate: true,
    }));
  }
}
