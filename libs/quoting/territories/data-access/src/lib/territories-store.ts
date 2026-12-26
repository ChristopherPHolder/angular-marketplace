import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Who looks after which customers. */
@Service()
export class TerritoriesStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'quoting/territories';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
