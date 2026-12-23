import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { PlanLoader } from '@marketplace/entities/plan/data-access';
import { Plan } from '@marketplace/entities/plan/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** Finds what the tiers program of a page show. */
@Service()
export class TiersProgramStore {
  private readonly plansLoader = inject(PlanLoader);
  private readonly usersLoader = inject(UserLoader);

  plans(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Plan> | undefined> {
    return this.plansLoader.list(request);
  }

  plan(id: () => string | undefined): ResourceRef<Plan | undefined> {
    return this.plansLoader.one(id);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
