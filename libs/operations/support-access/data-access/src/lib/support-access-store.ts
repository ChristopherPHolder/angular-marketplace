import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { PeopleStore } from '@marketplace/operations/people/data-access';
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** Seeing what a person sees. */
@Service()
export class SupportAccessStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'operations/support-access';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly leavesTracesIn = [inject(PeopleStore)];
  protected override readonly tells = [
    {
      on: 'send',
      topic: 'support-access.requested',
      text: 'Our support would like to look into your account',
    },
    {
      on: 'openAccount',
      topic: 'support-access.started',
      text: 'Support opened the account of {what}',
      value: 'name',
    },
  ] as const;
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);

  /** Goes into the log with the reason, so everybody can check it later. */
  async openAccount(user: User, reason: string): Promise<void> {
    await this.send('open-an-account', { reason }, user.id);
    this.tell('openAccount', user);
  }
}
