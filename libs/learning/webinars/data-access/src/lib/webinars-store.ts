import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { BookingLoader } from '@marketplace/entities/booking/data-access';
import { Booking } from '@marketplace/entities/booking/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';

/** Learning together, live. */
@Service()
export class WebinarsStore {
  private readonly coursesLoader = inject(CourseLoader);
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly repository = inject(CourseRepository);
  private readonly version = signal(0);

  /** Courses, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Course> | undefined> {
    const found = this.coursesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Course | undefined> {
    return this.coursesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: CourseDraft): Promise<Course> {
    const course = await this.repository.create(draft);
    this.refresh();
    return course;
  }

  async change(id: string, changes: Partial<CourseDraft>): Promise<Course> {
    const course = await this.repository.change(id, changes);
    this.refresh();
    return course;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  bookings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Booking> | undefined> {
    return this.bookingsLoader.list(request);
  }

  booking(id: () => string | undefined): ResourceRef<Booking | undefined> {
    return this.bookingsLoader.one(id);
  }
}
