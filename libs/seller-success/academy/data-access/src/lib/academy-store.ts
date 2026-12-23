import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import {
  Course,
  CourseDraft,
  CourseStatus,
  nextCourseStatuses,
} from '@marketplace/entities/course/model';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CourseStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Learning to sell better. */
@Service()
export class AcademyStore {
  private readonly coursesLoader = inject(CourseLoader);
  private readonly sellersLoader = inject(SellerLoader);
  private readonly repository = inject(CourseRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** What can be done with this one now. */
  steps(course: Course): readonly NextStep<CourseStatus>[] {
    const next = nextCourseStatuses(course);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(course: Course, status: CourseStatus): Promise<Course> {
    const moved = await this.repository.change(course.id, { status });
    this.refresh();
    return moved;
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

  sellers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    return this.sellersLoader.list(request);
  }

  seller(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `book-a-coaching-call`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `seller-success/academy/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
