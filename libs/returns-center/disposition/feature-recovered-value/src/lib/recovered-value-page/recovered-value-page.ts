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
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'available', label: 'Available' },
  { status: 'checking', label: 'Being checked' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'written-off', label: 'Written off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/disposition',
    label: 'Disposition lots',
    hint: 'Goods grouped by what will happen to them.',
  },
  {
    path: 'returns-center/disposition/choose-a-disposition',
    label: 'Choose a disposition',
    hint: 'Resell, repair, give or throw away.',
  },
  {
    path: 'returns-center/disposition/send-to-a-liquidator',
    label: 'Send to a liquidator',
    hint: 'Clear what isn’t worth handling one by one.',
  },
];

/** How much of the price came back through each route. */
@Component({
  selector: 'returns-center-recovered-value-page',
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
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './recovered-value-page.html',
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
export class RecoveredValuePage {
  private readonly store = inject(DispositionStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    available: this.store.count({ status: 'available' }),
    checking: this.store.count({ status: 'checking' }),
    blocked: this.store.count({ status: 'blocked' }),
    'written-off': this.store.count({ status: 'written-off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Recovered value',
      description: 'How much of the price came back through each route.',
      isPrivate: true,
    }));
  }
}
