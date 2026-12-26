import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { BookingLoader } from '@marketplace/entities/booking/data-access';

/** Guests who come and go. */
@Service()
export class VisitorsLogStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'facilities/visitors-log';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  readonly bookings = moreOf(BookingLoader);
  readonly booking = oneOf(BookingLoader);
}
