import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { VenueEvent } from '@marketplace/entities/venue-event/model';

import { VenueEventBoard } from '../venue-event-board/venue-event-board';
import { VenueEventMonth } from '../venue-event-month/venue-event-month';
import { VenueEventTimeline } from '../venue-event-timeline/venue-event-timeline';
import { VenueEventComparison } from '../venue-event-comparison/venue-event-comparison';
import { VenueEventBreakdown } from '../venue-event-breakdown/venue-event-breakdown';
import { VenueEventFigures } from '../venue-event-figures/venue-event-figures';
import { VenueEventWall } from '../venue-event-wall/venue-event-wall';
import { VenueEventListSheet } from '../venue-event-list-sheet/venue-event-list-sheet';
import { VenueEventBulk } from '../venue-event-bulk/venue-event-bulk';

/** The events of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-venue-event-ways',
  imports: [
    TextPipe,
    VenueEventBoard,
    VenueEventBreakdown,
    VenueEventBulk,
    VenueEventComparison,
    VenueEventFigures,
    VenueEventListSheet,
    VenueEventMonth,
    VenueEventTimeline,
    VenueEventWall,
  ],
  templateUrl: './venue-event-ways.html',
  styleUrl: './venue-event-ways.scss',
})
export class VenueEventWays {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: VenueEvent['status'];
  }>();

  protected readonly way = signal('list');
}
