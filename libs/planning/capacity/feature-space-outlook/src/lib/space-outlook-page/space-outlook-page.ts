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
import { StoreRow } from '@marketplace/entities/store/ui';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'open', label: 'Open' },
  { status: 'on-a-break', label: 'Closed for now' },
  { status: 'closed', label: 'Closed for good' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'planning/capacity',
    label: 'Capacity plans',
    hint: 'Every site and how full it will be.',
  },
  {
    path: 'planning/capacity/plan-warehouse-capacity',
    label: 'Plan warehouse capacity',
    hint: 'Say what a site can take in the coming months.',
  },
  {
    path: 'planning/capacity/reserve-overflow-space',
    label: 'Reserve overflow space',
    hint: 'Rent extra room for a peak.',
  },
];

/** When each site runs out of room. */
@Component({
  selector: 'planning-space-outlook-page',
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
    StoreRow,
    TextPipe,
  ],
  templateUrl: './space-outlook-page.html',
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
export class SpaceOutlookPage {
  private readonly store = inject(CapacityStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    open: this.store.count({ status: 'open' }),
    'on-a-break': this.store.count({ status: 'on-a-break' }),
    closed: this.store.count({ status: 'closed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Space outlook',
      description: 'When each site runs out of room.',
      isPrivate: true,
    }));
  }
}
