import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** Who is free, who is booked, and on what. */
@Service()
export class ResourcesStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'projects/resources';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
