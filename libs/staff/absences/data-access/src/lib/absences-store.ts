import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Absence, AbsenceDraft } from '@marketplace/entities/absence/model';
import {
  AbsenceLoader,
  AbsenceRepository,
} from '@marketplace/entities/absence/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Days somebody is away. */
@Service()
export class AbsencesStore extends KindStore<Absence, AbsenceDraft> {
  protected readonly domain = 'staff/absences';
  protected readonly loader = inject(AbsenceLoader);
  protected readonly repository = inject(AbsenceRepository);
  protected override readonly moves = [
    'approved',
    'declined',
    'withdrawn',
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
