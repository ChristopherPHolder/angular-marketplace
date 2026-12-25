import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import { CourseProgressLoader } from '@marketplace/entities/course-progress/data-access';

/** Learning to sell, buy and run a business here. */
@Service()
export class HomeStore extends KindStore<Course, CourseDraft> {
  protected readonly domain = 'learning/home';
  protected readonly loader = inject(CourseLoader);
  protected readonly repository = inject(CourseRepository);
  readonly courseProgresses = moreOf(CourseProgressLoader);
  readonly courseProgress = oneOf(CourseProgressLoader);
}
