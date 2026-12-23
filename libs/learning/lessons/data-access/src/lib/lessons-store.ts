import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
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
import { CatalogStore } from '@marketplace/learning/catalog/data-access';

/** One lesson at a time. */
@Service()
export class LessonsStore {
  private readonly courseProgressesLoader = inject(CourseProgressLoader);
  private readonly coursesLoader = inject(CourseLoader);
  private readonly repository = inject(CourseProgressRepository);
  private readonly catalog = inject(CatalogStore);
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
    this.catalog.refresh();
  }

  courses(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Course> | undefined> {
    return this.coursesLoader.list(request);
  }

  course(id: () => string | undefined): ResourceRef<Course | undefined> {
    return this.coursesLoader.one(id);
  }
}
