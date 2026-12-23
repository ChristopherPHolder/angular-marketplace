import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Training } from '@marketplace/entities/training/model';
import { TrainingTitlePipe } from '@marketplace/entities/training/ui';

/** Tells one of the trainings from the others. */
@Component({
  selector: 'staff-courses-page-item',
  imports: [Image, MarketLink, TrainingTitlePipe],
  template: `<ds-image [src]="training().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="'staff/training/course/' + training().id"
        >{{ training() | trainingTitle }}</a
      >
      <small>
        <span>{{ training().userName }}</span>
      </small>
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
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class CoursesPageItem {
  readonly training = input.required<Training>();
}
