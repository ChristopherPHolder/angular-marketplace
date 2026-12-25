import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
} from '@marketplace/entities/course-progress/model';
import {
  CourseProgressLoader,
  CourseProgressRepository,
} from '@marketplace/entities/course-progress/data-access';
import { LessonsStore } from '@marketplace/learning/lessons/data-access';

/** Showing you know it. */
@Service()
export class ExamsStore extends KindStore<CourseProgress, CourseProgressDraft> {
  protected readonly domain = 'learning/exams';
  protected readonly loader = inject(CourseProgressLoader);
  protected readonly repository = inject(CourseProgressRepository);
  protected override readonly leavesTracesIn = [inject(LessonsStore)];
}
