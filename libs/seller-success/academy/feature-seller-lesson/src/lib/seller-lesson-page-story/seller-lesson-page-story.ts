import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Course } from '@marketplace/entities/course/model';

/** What there is to know about this course. */
@Component({
  selector: 'seller-success-seller-lesson-page-story',
  imports: [TextPipe],
  template: `<section>
    <h2>{{ 'About' | text }}</h2>
    <p>{{ course().summary }}</p>
  </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SellerLessonPageStory {
  readonly course = input.required<Course>();
}
