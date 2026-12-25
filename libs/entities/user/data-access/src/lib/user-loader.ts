import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { User } from '@marketplace/entities/user/model';
import { UserRepository } from './user-repository';

/** Loads people for a page, and follows what is asked for. */
@Service()
export class UserLoader extends KindLoader<User> {
  protected readonly repository = inject(UserRepository);
}
