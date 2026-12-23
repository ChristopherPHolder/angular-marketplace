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
import { ReplaysStore } from '@marketplace/live/replays/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'startsAt', label: 'Oldest first' },
  { value: '-minutes', label: 'Planned length: highest first' },
  { value: '-viewers', label: 'Viewers: highest first' },
];

/** Past shows, to watch whenever you like. */
@Component({
  selector: 'live-replays-page',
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
  templateUrl: './replays-page.html',
})
export class ReplaysPage {
  private readonly store = inject(ReplaysStore);

  protected readonly address = injectListAddress({
    sort: '-startsAt',
    always: { status: 'ended' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Replays',
      description: 'Past shows, to watch whenever you like.',
    }));
  }
}
