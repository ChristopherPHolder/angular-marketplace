import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { ShiftLoader } from '@marketplace/entities/shift/data-access';

/** People who drive for you. */
@Service()
export class DriversStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'fleet/drivers';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active'] as const;
  readonly shifts = moreOf(ShiftLoader);
  readonly shift = oneOf(ShiftLoader);
}
