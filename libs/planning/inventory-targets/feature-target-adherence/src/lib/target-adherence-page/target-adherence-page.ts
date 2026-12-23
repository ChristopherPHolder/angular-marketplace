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
import { GoalRow } from '@marketplace/entities/goal/ui';
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'on-track', label: 'On track' },
  { status: 'at-risk', label: 'At risk' },
  { status: 'reached', label: 'Reached' },
  { status: 'dropped', label: 'Dropped' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'planning/inventory-targets',
    label: 'Stock targets',
    hint: 'Targets by item and place.',
  },
  {
    path: 'planning/inventory-targets/set-a-stock-target',
    label: 'Set a stock target',
    hint: 'Say how much should lie on the shelf.',
  },
  {
    path: 'planning/inventory-targets/apply-targets-in-bulk',
    label: 'Apply targets in bulk',
    hint: 'Set the same rule for a whole group of items.',
  },
];

/** Where stock sits above or below target. */
@Component({
  selector: 'planning-target-adherence-page',
  imports: [
    EmptyState,
    ErrorMessage,
    GoalRow,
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
  templateUrl: './target-adherence-page.html',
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
export class TargetAdherencePage {
  private readonly store = inject(InventoryTargetsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    'on-track': this.store.count({ status: 'on-track' }),
    'at-risk': this.store.count({ status: 'at-risk' }),
    reached: this.store.count({ status: 'reached' }),
    dropped: this.store.count({ status: 'dropped' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Target adherence',
      description: 'Where stock sits above or below target.',
      isPrivate: true,
    }));
  }
}
