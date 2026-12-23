import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LiveShowCard, LiveShowWays } from '@marketplace/entities/live-show/ui';
import { ShowsStore } from '@marketplace/live/shows/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-minutes', label: 'Planned length: highest first' },
  { value: '-viewers', label: 'Viewers: highest first' },
];

/** What is on this week, and who hosts it. */
@Component({
  selector: 'live-shows-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LiveShowCard,
    LiveShowWays,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './shows-page.html',
})
export class ShowsPage {
  private readonly store = inject(ShowsStore);

  protected readonly address = injectListAddress({
    sort: '-startsAt',
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Shows',
      description: 'What is on this week, and who hosts it.',
    }));
  }
}
