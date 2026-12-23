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
import { ConsignmentRow } from '@marketplace/entities/consignment/ui';
import { ConsignedStockStore } from '@marketplace/wholesale/consigned-stock/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'offered', label: 'Offered' },
  { status: 'accepted', label: 'Accepted' },
  { status: 'listed', label: 'In a sale' },
  { status: 'sold', label: 'Sold' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/consigned-stock',
    label: 'Stock at dealers',
    hint: 'Every consignment, where it is and what has sold.',
  },
  {
    path: 'wholesale/consigned-stock/place-consigned-stock',
    label: 'Place consigned stock',
    hint: 'Lend goods to a dealer who pays when they sell.',
  },
  {
    path: 'wholesale/consigned-stock/report-consigned-sales',
    label: 'Report consigned sales',
    hint: 'Tell us what left your shelves since the last report.',
  },
];

/** How fast consigned goods sell, dealer by dealer. */
@Component({
  selector: 'wholesale-consignment-turnover-page',
  imports: [
    ConsignmentRow,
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
  templateUrl: './consignment-turnover-page.html',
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
export class ConsignmentTurnoverPage {
  private readonly store = inject(ConsignedStockStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    offered: this.store.count({ status: 'offered' }),
    accepted: this.store.count({ status: 'accepted' }),
    listed: this.store.count({ status: 'listed' }),
    sold: this.store.count({ status: 'sold' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Consignment turnover',
      description: 'How fast consigned goods sell, dealer by dealer.',
      isPrivate: true,
    }));
  }
}
