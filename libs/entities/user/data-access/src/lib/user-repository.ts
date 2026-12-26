import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { User, UserDraft, USER_KIND } from '@marketplace/entities/user/model';

/** The people of the current market, from our own backend. */
@Service()
export class UserRepository extends KindRepository<User, UserDraft> {
  readonly kind = USER_KIND;
}
