import { Component, inject } from '@angular/core';
import { SocialProofStore } from '@marketplace/blocks/social-proof/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TestimonialsOptions,
  readTestimonialsOptions,
} from '../testimonials-options';
import { TestimonialsSingle } from '../testimonials-single/testimonials-single';
import { TestimonialsWall } from '../testimonials-wall/testimonials-wall';

/** What people wrote about what they bought, in their own words. */
@Component({
  selector: 'blocks-testimonials-widget',
  imports: [TestimonialsSingle, TestimonialsWall, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="reviews"
      [isEmpty]="reviews.hasValue() && !reviews.value().items.length"
      empty="Nobody wrote a review yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the reviews"
      like="picture"
    >
      <ng-template>
        @switch (design) {
          @case ('single') {
            <blocks-testimonials-single
              [options]="options"
              [reviews]="reviews.value()!.items"
            />
          }
          @default {
            <blocks-testimonials-wall
              [options]="options"
              [reviews]="reviews.value()!.items"
            />
          }
        }
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class TestimonialsWidget {
  private readonly widget = injectWidget<TestimonialsOptions>();
  private readonly store = inject(SocialProofStore);
  protected readonly design = this.widget.design ?? 'wall';
  protected readonly options = readTestimonialsOptions(this.widget.options);
  protected readonly reviews = this.store.reviews(() => ({
    filters: { status: 'published', rating: `${this.options.least}..5` },
    sort: '-writtenAt',
    pageSize: this.options.count,
  }));
}
