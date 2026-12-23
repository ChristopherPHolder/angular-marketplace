import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CourseProgressRepository } from '@marketplace/entities/course-progress/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
  canCourseProgressBecome,
  selectCourseProgresses,
} from '@marketplace/entities/course-progress/model';
import { courseProgressMother } from './course-progress.mother';

/**
 * Keeps progress in courses in memory and really lists, finds and changes them.
 * Tell it what there is with `setCourseProgresses()`.
 */
@Service({ autoProvided: false })
export class CourseProgressRepositoryFake
  implements Pick<CourseProgressRepository, keyof CourseProgressRepository>
{
  private items: readonly CourseProgress[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCourseProgresses(items: readonly CourseProgress[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCourseProgresses(): readonly CourseProgress[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<CourseProgress>> {
    this.check();
    return selectCourseProgresses(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly CourseProgress[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<CourseProgress> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found)
      throw new ApiError(404, `There is no progress in a course ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CourseProgressDraft): Promise<CourseProgress> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = courseProgressMother.build({
      status: 'started',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<CourseProgressDraft>,
  ): Promise<CourseProgress> {
    const before = await this.get(id);
    if (changes.status && !canCourseProgressBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideCourseProgressRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CourseProgressRepositoryFake,
    {
      provide: CourseProgressRepository,
      useExisting: CourseProgressRepositoryFake,
    },
  ]);
}
