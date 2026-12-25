import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
} from '@marketplace/entities/course-progress/model';
import {
  CourseProgressLoader,
  CourseProgressRepository,
} from '@marketplace/entities/course-progress/data-access';
import { CatalogStore } from '@marketplace/learning/catalog/data-access';
import { CourseLoader } from '@marketplace/entities/course/data-access';

/** One lesson at a time. */
@Service()
export class LessonsStore extends KindStore<
  CourseProgress,
  CourseProgressDraft
> {
  protected readonly domain = 'learning/lessons';
  protected readonly loader = inject(CourseProgressLoader);
  protected readonly repository = inject(CourseProgressRepository);
  protected override readonly leavesTracesIn = [inject(CatalogStore)];
  readonly courses = moreOf(CourseLoader);
  readonly course = oneOf(CourseLoader);
}
