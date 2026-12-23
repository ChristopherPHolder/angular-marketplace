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
import { ItemRow } from '@marketplace/entities/item/ui';
import { OrderGridsStore } from '@marketplace/wholesale/order-grids/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'retired', label: 'No longer sold' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/order-grids',
    label: 'Order grids',
    hint: 'The articles that dealers order as a matrix of variants.',
  },
  {
    path: 'wholesale/order-grids/build-an-order-grid',
    label: 'Build an order grid',
    hint: 'Say which variants go across and which go down.',
  },
  {
    path: 'wholesale/order-grids/paste-an-order',
    label: 'Paste an order',
    hint: 'Copy rows from your spreadsheet instead of typing them.',
  },
];

/** Which variants move and which are left on the shelf. */
@Component({
  selector: 'wholesale-grid-ordering-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ItemRow,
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
  templateUrl: './grid-ordering-page.html',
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
export class GridOrderingPage {
  private readonly store = inject(OrderGridsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    approved: this.store.count({ status: 'approved' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Grid ordering',
      description: 'Which variants move and which are left on the shelf.',
      isPrivate: true,
    }));
  }
}
