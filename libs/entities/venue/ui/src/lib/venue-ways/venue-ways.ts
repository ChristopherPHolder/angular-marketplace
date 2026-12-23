import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Venue } from '@marketplace/entities/venue/model';

import { VenueBoard } from '../venue-board/venue-board';
import { VenueMonth } from '../venue-month/venue-month';
import { VenueTimeline } from '../venue-timeline/venue-timeline';
import { VenuePlaces } from '../venue-places/venue-places';
import { VenueComparison } from '../venue-comparison/venue-comparison';
import { VenueBreakdown } from '../venue-breakdown/venue-breakdown';
import { VenueWall } from '../venue-wall/venue-wall';
import { VenueListSheet } from '../venue-list-sheet/venue-list-sheet';
import { VenueBulk } from '../venue-bulk/venue-bulk';

/** The halls of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-venue-ways',
  imports: [
    TextPipe,
    VenueBoard,
    VenueBreakdown,
    VenueBulk,
    VenueComparison,
    VenueListSheet,
    VenueMonth,
    VenuePlaces,
    VenueTimeline,
    VenueWall,
  ],
  templateUrl: './venue-ways.html',
  styleUrl: './venue-ways.scss',
})
export class VenueWays {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Venue['status'];
  }>();

  protected readonly way = signal('list');
}
