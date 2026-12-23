import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/automation/home/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { WorkflowRow } from '@marketplace/entities/workflow/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'on', label: 'On' },
  { status: 'paused', label: 'Paused' },
  { status: 'archived', label: 'Archived' },
] as const;

/** What ran today, what failed, and the time it saved. */
@Component({
  selector: 'automation-automation-home-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
    WorkflowRow,
  ],
  templateUrl: './automation-home-page.html',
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
  `,
})
export class AutomationHomePage {
  private readonly store = inject(HomeStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    on: this.store.count({ status: 'on' }),
    paused: this.store.count({ status: 'paused' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Automation home',
      description: 'What ran today, what failed, and the time it saved.',
      isPrivate: true,
    }));
  }
}
