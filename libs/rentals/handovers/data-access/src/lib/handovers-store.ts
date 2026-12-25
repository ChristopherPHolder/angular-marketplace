import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Rental, RentalDraft } from '@marketplace/entities/rental/model';
import {
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** The moment something changes hands. */
@Service()
export class HandoversStore extends KindStore<Rental, RentalDraft> {
  protected readonly domain = 'rentals/handovers';
  protected readonly loader = inject(RentalLoader);
  protected readonly repository = inject(RentalRepository);
  protected override readonly moves = ['returned', 'cancelled'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
