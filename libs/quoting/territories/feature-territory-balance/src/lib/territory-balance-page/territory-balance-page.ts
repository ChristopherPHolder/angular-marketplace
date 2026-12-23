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
import { UserRow } from '@marketplace/entities/user/ui';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'active', label: 'Active' },
  { status: 'invited', label: 'Invited' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'closed', label: 'Closed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/territories',
    label: 'Sales territories',
    hint: 'Accounts grouped by owner.',
  },
  {
    path: 'quoting/territories/draw-a-territory',
    label: 'Draw a territory',
    hint: 'Decide what one person covers.',
  },
  {
    path: 'quoting/territories/reassign-accounts',
    label: 'Reassign accounts',
    hint: 'Pass accounts from one person to another.',
  },
];

/** Whether workload and value are shared fairly. */
@Component({
  selector: 'quoting-territory-balance-page',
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
    TextPipe,
    UserRow,
  ],
  templateUrl: './territory-balance-page.html',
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
export class TerritoryBalancePage {
  private readonly store = inject(TerritoriesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    active: this.store.count({ status: 'active' }),
    invited: this.store.count({ status: 'invited' }),
    blocked: this.store.count({ status: 'blocked' }),
    closed: this.store.count({ status: 'closed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Territory balance',
      description: 'Whether workload and value are shared fairly.',
      isPrivate: true,
    }));
  }
}
