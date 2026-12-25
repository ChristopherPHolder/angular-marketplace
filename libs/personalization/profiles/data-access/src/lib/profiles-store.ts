import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** What we know about one visitor. */
@Service()
export class ProfilesStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'personalization/profiles';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active', 'closed'] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
