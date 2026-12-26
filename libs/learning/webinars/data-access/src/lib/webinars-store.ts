import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import { BookingLoader } from '@marketplace/entities/booking/data-access';

/** Learning together, live. */
@Service()
export class WebinarsStore extends KindStore<Course, CourseDraft> {
  protected readonly domain = 'learning/webinars';
  protected readonly loader = inject(CourseLoader);
  protected readonly repository = inject(CourseRepository);
  readonly bookings = moreOf(BookingLoader);
  readonly booking = oneOf(BookingLoader);
}
