import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Course } from '@marketplace/entities/course/model';
import { CourseRepository } from './course-repository';

/** Loads courses for a page, and follows what is asked for. */
@Service()
export class CourseLoader extends KindLoader<Course> {
  protected readonly repository = inject(CourseRepository);
}
