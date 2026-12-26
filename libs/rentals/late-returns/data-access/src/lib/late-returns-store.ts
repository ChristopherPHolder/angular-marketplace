import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Rental, RentalDraft } from '@marketplace/entities/rental/model';
import {
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';

/** Rentals that should be back and are not. */
@Service()
export class LateReturnsStore extends KindStore<Rental, RentalDraft> {
  protected readonly domain = 'rentals/late-returns';
  protected readonly loader = inject(RentalLoader);
  protected readonly repository = inject(RentalRepository);
  protected override readonly moves = ['returned', 'cancelled'] as const;
  readonly notifications = moreOf(NotificationLoader);
  readonly notification = oneOf(NotificationLoader);
}
