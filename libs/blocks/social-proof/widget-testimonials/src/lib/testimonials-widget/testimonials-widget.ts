import { Component, inject } from '@angular/core';
import { SocialProofStore } from '@marketplace/blocks/social-proof/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TestimonialsOptions,
  readTestimonialsOptions,
} from '../testimonials-options';
import { TestimonialsSingle } from '../testimonials-single/testimonials-single';
import { TestimonialsWall } from '../testimonials-wall/testimonials-wall';

/** What people wrote about what they bought, in their own words. */
@Component({
  selector: 'blocks-testimonials-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    TestimonialsSingle,
    TestimonialsWall,
    TextPipe,
  ],
  template: `@if (reviews.hasValue()) {
      @if (!reviews.value().items.length) {
        <ds-empty-state
          [heading]="'Nobody wrote a review yet' | text"
          [level]="3"
        />
      } @else {
        @switch (design) {
          @case ('single') {
            <blocks-testimonials-single
              [options]="options"
              [reviews]="reviews.value().items"
            />
          }
          @default {
            <blocks-testimonials-wall
              [options]="options"
              [reviews]="reviews.value().items"
            />
          }
        }
      }
    } @else if (reviews.error()) {
      <core-error-message
        message="We couldn’t load the reviews"
        (retry)="reviews.reload()"
      />
    } @else {
      <ds-loading-state like="picture" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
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
