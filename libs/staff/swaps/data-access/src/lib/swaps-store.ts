import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shift, ShiftDraft } from '@marketplace/entities/shift/model';
import {
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Trading shifts with each other. */
@Service()
export class SwapsStore extends KindStore<Shift, ShiftDraft> {
  protected readonly domain = 'staff/swaps';
  protected readonly loader = inject(ShiftLoader);
  protected readonly repository = inject(ShiftRepository);
  protected override readonly moves = ['confirmed'] as const;
  protected override readonly leavesTracesIn = [inject(ShiftsStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
