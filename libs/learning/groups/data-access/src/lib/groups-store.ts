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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Who in a team has learned what. */
@Service()
export class GroupsStore extends KindStore<
  CourseProgress,
  CourseProgressDraft
> {
  protected readonly domain = 'learning/groups';
  protected readonly loader = inject(CourseProgressLoader);
  protected readonly repository = inject(CourseProgressRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
