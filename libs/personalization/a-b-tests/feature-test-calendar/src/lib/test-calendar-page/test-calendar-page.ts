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
import { ExperimentRow } from '@marketplace/entities/experiment/ui';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'running', label: 'Running' },
  { status: 'paused', label: 'Paused' },
  { status: 'finished', label: 'Finished' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'personalization/a-b-tests',
    label: 'Tests',
    hint: 'Experiments running and finished.',
  },
  {
    path: 'personalization/a-b-tests/plan-a-test',
    label: 'Plan a test',
    hint: 'State what you expect before you look.',
  },
  {
    path: 'personalization/a-b-tests/stop-a-test-early',
    label: 'Stop a test early',
    hint: 'Stop for harm or a fault, not for impatience.',
  },
];

/** What runs when, so tests don't collide. */
@Component({
  selector: 'personalization-test-calendar-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ExperimentRow,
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
  templateUrl: './test-calendar-page.html',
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
export class TestCalendarPage {
  private readonly store = inject(ABTestsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    running: this.store.count({ status: 'running' }),
    paused: this.store.count({ status: 'paused' }),
    finished: this.store.count({ status: 'finished' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Test calendar',
      description: 'What runs when, so tests don’t collide.',
      isPrivate: true,
    }));
  }
}
