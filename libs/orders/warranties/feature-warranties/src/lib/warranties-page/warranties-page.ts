import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SearchField } from '@marketplace/design-system/search-field';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WarrantiesStore } from '@marketplace/orders/warranties/data-access';
import {
  WarrantyState,
  warrantiesOf,
} from '@marketplace/orders/warranties/util';
import { WarrantyCard } from '../warranty-card/warranty-card';

/** With fewer, nobody has to search. */
const MANY = 6;

const GROUPS: readonly {
  readonly state: WarrantyState;
  readonly name: string;
  readonly hint: string;
}[] = [
  {
    state: 'soon',
    name: 'Ends soon',
    hint: 'Have a good look at these now. What you report before the day still counts.',
  },
  {
    state: 'covered',
    name: 'Covered',
    hint: 'When one breaks, its seller repairs it or sends another one.',
  },
  {
    state: 'over',
    name: 'Over',
    hint: 'The seller doesn’t have to help any more. Many still do, so ask.',
  },
];

/** Everything somebody has at home, and how long its seller answers for it. */
@Component({
  selector: 'orders-warranties-page',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    SearchField,
    Slot,
    TextPipe,
    WarrantyCard,
  ],
  templateUrl: './warranties-page.html',
  styleUrl: './warranties-page.scss',
})
export class WarrantiesPage {
  protected readonly orders = inject(WarrantiesStore).list(() => ({
    filters: { status: 'delivered' },
    sort: '-placedAt',
    pageSize: 100,
  }));
  private readonly warranties = computed(() =>
    warrantiesOf(this.orders.hasValue() ? this.orders.value().items : []),
  );
  protected readonly search = signal('');
  protected readonly isLong = computed(() => this.warranties().length > MANY);
  protected readonly isEmpty = computed(() => !this.warranties().length);
  protected readonly groups = computed(() => {
    const words = this.search().trim().toLowerCase();
    const found = this.warranties().filter(({ line, sellerName }) =>
      `${line.listingName} ${sellerName}`.toLowerCase().includes(words),
    );
    return GROUPS.map((group) => ({
      ...group,
      warranties: found.filter(({ state }) => state === group.state),
    })).filter(({ warranties }) => warranties.length);
  });

  constructor() {
    describePage(() => ({ title: 'Warranties', isPrivate: true }));
  }
}
