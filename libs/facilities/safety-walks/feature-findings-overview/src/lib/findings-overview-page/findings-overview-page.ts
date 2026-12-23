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
import { TaskRow } from '@marketplace/entities/task/ui';
import { SafetyWalksStore } from '@marketplace/facilities/safety-walks/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Open' },
  { status: 'doing', label: 'In progress' },
  { status: 'waiting', label: 'Waiting' },
  { status: 'done', label: 'Done' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'facilities/safety-walks',
    label: 'Safety inspections',
    hint: 'Rounds planned and finished.',
  },
  {
    path: 'facilities/safety-walks/run-a-safety-inspection',
    label: 'Run a safety inspection',
    hint: 'Tick through the checks on your way round.',
  },
  {
    path: 'facilities/safety-walks/close-a-finding',
    label: 'Close a finding',
    hint: 'Confirm that a hazard has been removed.',
  },
];

/** Open findings by building. */
@Component({
  selector: 'facilities-findings-overview-page',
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
    TaskRow,
    TextPipe,
  ],
  templateUrl: './findings-overview-page.html',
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
export class FindingsOverviewPage {
  private readonly store = inject(SafetyWalksStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    doing: this.store.count({ status: 'doing' }),
    waiting: this.store.count({ status: 'waiting' }),
    done: this.store.count({ status: 'done' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Findings overview',
      description: 'Open findings by building.',
      isPrivate: true,
    }));
  }
}
