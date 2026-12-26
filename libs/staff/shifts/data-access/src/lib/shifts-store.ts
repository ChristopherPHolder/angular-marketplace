import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shift, ShiftDraft } from '@marketplace/entities/shift/model';
import {
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Who works when. */
@Service()
export class ShiftsStore extends KindStore<Shift, ShiftDraft> {
  protected readonly domain = 'staff/shifts';
  protected readonly loader = inject(ShiftLoader);
  protected readonly repository = inject(ShiftRepository);
  protected override readonly moves = [
    'confirmed',
    'offered',
    'cancelled',
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
