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
import { ScenariosStore } from '@marketplace/planning/scenarios/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'running', label: 'Running' },
  { status: 'paused', label: 'Paused' },
  { status: 'finished', label: 'Finished' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'planning/scenarios',
    label: 'What-if scenarios',
    hint: 'Scenarios built so far.',
  },
  {
    path: 'planning/scenarios/build-a-scenario',
    label: 'Build a scenario',
    hint: 'Change an assumption and see what follows.',
  },
  {
    path: 'planning/scenarios/adopt-a-scenario',
    label: 'Adopt a scenario',
    hint: 'Make the chosen version the real plan.',
  },
];

/** Scenarios side by side. */
@Component({
  selector: 'planning-scenario-comparison-page',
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
  templateUrl: './scenario-comparison-page.html',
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
export class ScenarioComparisonPage {
  private readonly store = inject(ScenariosStore);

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
      title: 'Scenario comparison',
      description: 'Scenarios side by side.',
      isPrivate: true,
    }));
  }
}
