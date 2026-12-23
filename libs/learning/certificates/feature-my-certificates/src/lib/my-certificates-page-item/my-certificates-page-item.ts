import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { CourseProgress } from '@marketplace/entities/course-progress/model';
import { CourseProgressTitlePipe } from '@marketplace/entities/course-progress/ui';

/** Tells one of the progress in courses from the others. */
@Component({
  selector: 'learning-my-certificates-page-item',
  imports: [CourseProgressTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="chart" [size]="20" /></span>
    <div>
      <strong>{{ courseProgress() | courseProgressTitle }}</strong>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class MyCertificatesPageItem {
  readonly courseProgress = input.required<CourseProgress>();
}
