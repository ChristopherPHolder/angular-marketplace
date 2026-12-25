import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';

/** Every course there is. */
@Service()
export class CatalogStore extends KindStore<Course, CourseDraft> {
  protected readonly domain = 'learning/catalog';
  protected readonly loader = inject(CourseLoader);
  protected readonly repository = inject(CourseRepository);
}
