import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { LiveShow, LiveShowDraft } from '@marketplace/entities/live-show/model';
import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';
import { PlanningStore } from '@marketplace/live/planning/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Running a show while it is on. */
@Service()
export class ControlRoomStore extends KindStore<LiveShow, LiveShowDraft> {
  protected readonly domain = 'live/control-room';
  protected readonly loader = inject(LiveShowLoader);
  protected readonly repository = inject(LiveShowRepository);
  protected override readonly moves = ['live', 'ended'] as const;
  protected override readonly leavesTracesIn = [inject(PlanningStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
