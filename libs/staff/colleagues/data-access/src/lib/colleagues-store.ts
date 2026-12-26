import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import { ShiftLoader } from '@marketplace/entities/shift/data-access';

/** The people you work with. */
@Service()
export class ColleaguesStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'staff/colleagues';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly leavesTracesIn = [inject(ShiftsStore)];
  readonly shifts = moreOf(ShiftLoader);
  readonly shift = oneOf(ShiftLoader);
}
