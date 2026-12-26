import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Visits to customers, from request to done. */
@Service()
export class HomeStore extends KindStore<Booking, BookingDraft> {
  protected readonly domain = 'field-service/home';
  protected readonly loader = inject(BookingLoader);
  protected readonly repository = inject(BookingRepository);
  protected override readonly moves = [
    'confirmed',
    'completed',
    'cancelled',
    'missed',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
