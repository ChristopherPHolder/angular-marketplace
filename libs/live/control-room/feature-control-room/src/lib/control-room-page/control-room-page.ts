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
import { LiveShowRow } from '@marketplace/entities/live-show/ui';
import { ControlRoomStore } from '@marketplace/live/control-room/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'scheduled', label: 'Announced' },
  { status: 'live', label: 'Live now' },
  { status: 'ended', label: 'Ended' },
  { status: 'cancelled', label: 'Cancelled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'live/control-room/camera-check',
    label: 'Camera check',
    hint: 'Check the camera and the sound before anybody watches.',
  },
];

/** Viewers, chat and what is selling, while you are live. */
@Component({
  selector: 'live-control-room-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LiveShowRow,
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
  templateUrl: './control-room-page.html',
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
export class ControlRoomPage {
  private readonly store = inject(ControlRoomStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    scheduled: this.store.count({ status: 'scheduled' }),
    live: this.store.count({ status: 'live' }),
    ended: this.store.count({ status: 'ended' }),
    cancelled: this.store.count({ status: 'cancelled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Control room',
      description: 'Viewers, chat and what is selling, while you are live.',
      isPrivate: true,
    }));
  }
}
