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
import { InterventionsStore } from '@marketplace/seller-relations/interventions/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'new', label: 'New' },
  { status: 'open', label: 'In progress' },
  { status: 'waiting', label: 'Waiting for an answer' },
  { status: 'solved', label: 'Solved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/interventions',
    label: 'Seller warnings',
    hint: 'Open warnings and follow-ups.',
  },
  {
    path: 'seller-relations/interventions/warn-a-seller',
    label: 'Warn a seller',
    hint: 'Be specific, so they know what to change.',
  },
  {
    path: 'seller-relations/interventions/lift-a-suspension',
    label: 'Lift a suspension',
    hint: 'Reopen a shop once the cause is fixed.',
  },
];

/** Whether warnings lead to better selling. */
@Component({
  selector: 'seller-relations-intervention-results-page',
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
  templateUrl: './intervention-results-page.html',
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
export class InterventionResultsPage {
  private readonly store = inject(InterventionsStore);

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
      title: 'Intervention results',
      description: 'Whether warnings lead to better selling.',
      isPrivate: true,
    }));
  }
}
