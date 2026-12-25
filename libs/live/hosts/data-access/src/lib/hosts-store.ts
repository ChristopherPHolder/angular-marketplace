import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { LiveShowLoader } from '@marketplace/entities/live-show/data-access';

/** The people who present. */
@Service()
export class HostsStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'live/hosts';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  readonly liveShows = moreOf(LiveShowLoader);
  readonly liveShow = oneOf(LiveShowLoader);
}
