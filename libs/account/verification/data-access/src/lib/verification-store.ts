import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';

/** Showing that somebody is real. */
@Service()
export class VerificationStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'account/verification';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly hears = ['identity.approved'];
  protected override readonly tells = [
    {
      on: 'send',
      topic: 'identity.submitted',
      text: 'Somebody sent us their document',
    },
  ] as const;
}
