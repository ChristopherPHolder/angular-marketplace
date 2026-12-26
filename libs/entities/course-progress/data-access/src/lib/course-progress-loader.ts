import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { CourseProgress } from '@marketplace/entities/course-progress/model';
import { CourseProgressRepository } from './course-progress-repository';

/** Loads progress in courses for a page, and follows what is asked for. */
@Service()
export class CourseProgressLoader extends KindLoader<CourseProgress> {
  protected readonly repository = inject(CourseProgressRepository);
}
