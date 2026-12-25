import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { LiveShow, LiveShowDraft } from '@marketplace/entities/live-show/model';
import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';

/** Shows you missed. */
@Service()
export class ReplaysStore extends KindStore<LiveShow, LiveShowDraft> {
  protected readonly domain = 'live/replays';
  protected readonly loader = inject(LiveShowLoader);
  protected readonly repository = inject(LiveShowRepository);
}
