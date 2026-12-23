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
import {
  CourseProgressLoader,
  CourseProgressRepository,
} from '@marketplace/entities/course-progress/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
} from '@marketplace/entities/course-progress/model';
import { CourseLoader } from '@marketplace/entities/course/data-access';
import { Course } from '@marketplace/entities/course/model';
import { LessonsStore } from '@marketplace/learning/lessons/data-access';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Trying what you just learned. */
@Service()
export class ExercisesStore {
  private readonly courseProgressesLoader = inject(CourseProgressLoader);
  private readonly coursesLoader = inject(CourseLoader);
  private readonly repository = inject(CourseProgressRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly lessons = inject(LessonsStore);
  private readonly version = signal(0);

  /** Progress in courses, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<CourseProgress> | undefined> {
    const found = this.courseProgressesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<CourseProgress | undefined> {
    return this.courseProgressesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'started' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: CourseProgressDraft): Promise<CourseProgress> {
    const courseProgress = await this.repository.create(draft);
    this.refresh();
    return courseProgress;
  }

  async change(
    id: string,
    changes: Partial<CourseProgressDraft>,
  ): Promise<CourseProgress> {
    const courseProgress = await this.repository.change(id, changes);
    this.refresh();
    return courseProgress;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.lessons.refresh();
  }

  courses(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Course> | undefined> {
    return this.coursesLoader.list(request);
  }

  course(id: () => string | undefined): ResourceRef<Course | undefined> {
    return this.coursesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `exercise`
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
        kind: `learning/exercises/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
