import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import { CatalogStore } from '@marketplace/learning/catalog/data-access';
import { CourseProgressLoader } from '@marketplace/entities/course-progress/data-access';

/** Courses in a good order. */
@Service()
export class PathsStore extends KindStore<Course, CourseDraft> {
  protected readonly domain = 'learning/paths';
  protected readonly loader = inject(CourseLoader);
  protected readonly repository = inject(CourseRepository);
  protected override readonly leavesTracesIn = [inject(CatalogStore)];
  readonly courseProgresses = moreOf(CourseProgressLoader);
  readonly courseProgress = oneOf(CourseProgressLoader);
}
