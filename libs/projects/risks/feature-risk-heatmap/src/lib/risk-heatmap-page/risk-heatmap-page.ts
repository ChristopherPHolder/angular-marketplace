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
import { CaseRow } from '@marketplace/entities/case/ui';
import { RisksStore } from '@marketplace/projects/risks/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'new', label: 'New' },
  { status: 'open', label: 'In progress' },
  { status: 'waiting', label: 'Waiting for an answer' },
  { status: 'solved', label: 'Solved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'projects/risks',
    label: 'Risk register',
    hint: 'Risks by project, the worst first.',
  },
  {
    path: 'projects/risks/raise-a-risk',
    label: 'Raise a risk',
    hint: 'Say what worries you before it happens.',
  },
  {
    path: 'projects/risks/plan-a-mitigation',
    label: 'Plan a mitigation',
    hint: 'Set out what you will do to lower a risk.',
  },
];

/** Likelihood against damage, across projects. */
@Component({
  selector: 'projects-risk-heatmap-page',
  imports: [
    CaseRow,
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
  templateUrl: './risk-heatmap-page.html',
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
export class RiskHeatmapPage {
  private readonly store = inject(RisksStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    new: this.store.count({ status: 'new' }),
    open: this.store.count({ status: 'open' }),
    waiting: this.store.count({ status: 'waiting' }),
    solved: this.store.count({ status: 'solved' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Risk heatmap',
      description: 'Likelihood against damage, across projects.',
      isPrivate: true,
    }));
  }
}
