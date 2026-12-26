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
import { LessonsStore } from '@marketplace/learning/lessons/data-access';
import { CourseLoader } from '@marketplace/entities/course/data-access';

/** Trying what you just learned. */
@Service()
export class ExercisesStore extends KindStore<
  CourseProgress,
  CourseProgressDraft
> {
  protected readonly domain = 'learning/exercises';
  protected readonly loader = inject(CourseProgressLoader);
  protected readonly repository = inject(CourseProgressRepository);
  protected override readonly leavesTracesIn = [inject(LessonsStore)];
  readonly courses = moreOf(CourseLoader);
  readonly course = oneOf(CourseLoader);
}
