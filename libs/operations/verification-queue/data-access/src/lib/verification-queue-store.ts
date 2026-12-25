import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** Checking who people are. */
@Service()
export class VerificationQueueStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'operations/verification-queue';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  protected override readonly hears = ['identity.submitted'];
  protected override readonly leavesTracesIn = [inject(PeopleStore)];
  protected override readonly tells = [
    {
      on: 'active',
      topic: 'identity.approved',
      text: 'We know who you are now. Your badge is on your profile.',
      tone: 'success',
    },
  ] as const;
}
