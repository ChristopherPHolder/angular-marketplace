import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  Course,
  CourseDraft,
  canCourseBecome,
  selectCourses,
} from '@marketplace/entities/course/model';
import { courseMother } from './course.mother';

/**
 * Keeps courses in memory and really lists, finds and changes them.
 * Tell it what there is with `setCourses()`.
 */
@Service({ autoProvided: false })
export class CourseRepositoryFake
  implements Pick<CourseRepository, keyof CourseRepository>
{
  private items: readonly Course[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCourses(items: readonly Course[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCourses(): readonly Course[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Course>> {
    this.check();
    return selectCourses(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Course[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Course> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no course ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CourseDraft): Promise<Course> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = courseMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CourseDraft>): Promise<Course> {
    const before = await this.get(id);
    if (changes.status && !canCourseBecome(before, changes.status)) {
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

export function provideCourseRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CourseRepositoryFake,
    { provide: CourseRepository, useExisting: CourseRepositoryFake },
  ]);
}
