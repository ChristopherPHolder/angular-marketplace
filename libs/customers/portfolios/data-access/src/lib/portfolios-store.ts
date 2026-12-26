import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';

/** Who looks after whom. */
@Service()
export class PortfoliosStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'customers/portfolios';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly leavesTracesIn = [inject(TimelinesStore)];
}
