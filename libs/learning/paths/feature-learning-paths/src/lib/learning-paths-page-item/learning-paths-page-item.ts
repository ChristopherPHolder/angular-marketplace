import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Course } from '@marketplace/entities/course/model';
import { CourseTitlePipe } from '@marketplace/entities/course/ui';

/** Tells one of the courses from the others. */
@Component({
  selector: 'learning-learning-paths-page-item',
  imports: [CourseTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="course().cover?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="'learning/paths/learning-path/' + course().id"
        >{{ course() | courseTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class LearningPathsPageItem {
  readonly course = input.required<Course>();
}
