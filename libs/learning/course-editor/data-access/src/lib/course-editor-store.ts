import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Course, CourseDraft } from '@marketplace/entities/course/model';
import {
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import { CatalogStore } from '@marketplace/learning/catalog/data-access';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';

/** Writing courses for others. */
@Service()
export class CourseEditorStore extends KindStore<Course, CourseDraft> {
  protected readonly domain = 'learning/course-editor';
  protected readonly loader = inject(CourseLoader);
  protected readonly repository = inject(CourseRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(CatalogStore)];
  readonly mediaAssets = moreOf(MediaAssetLoader);
  readonly mediaAsset = oneOf(MediaAssetLoader);
}
