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

/** Proof of what you finished. */
@Service()
export class CertificatesStore extends KindStore<
  CourseProgress,
  CourseProgressDraft
> {
  protected readonly domain = 'learning/certificates';
  protected readonly loader = inject(CourseProgressLoader);
  protected readonly repository = inject(CourseProgressRepository);
  protected override readonly hears = ['course.finished'];
}
