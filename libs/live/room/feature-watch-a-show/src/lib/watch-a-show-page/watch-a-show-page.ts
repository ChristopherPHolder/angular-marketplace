import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { LiveShowCard } from '@marketplace/entities/live-show/ui';
import { RoomStore } from '@marketplace/live/room/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'scheduled', label: 'Announced' },
  { status: 'live', label: 'Live now' },
  { status: 'ended', label: 'Ended' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;

/** The show, the offers and the chat on one screen. */
@Component({
  selector: 'live-watch-a-show-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LiveShowCard,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './watch-a-show-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
  `,
})
export class WatchAShowPage {
  private readonly store = inject(RoomStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    scheduled: this.store.count({ status: 'scheduled' }),
    live: this.store.count({ status: 'live' }),
    ended: this.store.count({ status: 'ended' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Watch a show',
      description: 'The show, the offers and the chat on one screen.',
    }));
  }
}
