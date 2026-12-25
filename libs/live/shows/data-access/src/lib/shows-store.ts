import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { LiveShow, LiveShowDraft } from '@marketplace/entities/live-show/model';
import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';

/** The programme of live shows. */
@Service()
export class ShowsStore extends KindStore<LiveShow, LiveShowDraft> {
  protected readonly domain = 'live/shows';
  protected readonly loader = inject(LiveShowLoader);
  protected readonly repository = inject(LiveShowRepository);
}
