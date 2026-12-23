import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Rating } from '@marketplace/design-system/rating';
import { Turns } from '@marketplace/design-system/turns';
import { Review } from '@marketplace/entities/review/model';
import { TestimonialsOptions } from '../testimonials-options';

/**
 * One at a time, large enough to be the only thing on the page. Faces lead to
 * the others.
 */
@Component({
  selector: 'blocks-testimonials-single',
  imports: [
    Avatar,
    BlockHeading,
    MarketLink,
    NumberPipe,
    Rating,
    TextPipe,
    Turns,
  ],
  templateUrl: './testimonials-single.html',
  styleUrl: './testimonials-single.scss',
})
export class TestimonialsSingle {
  readonly options = input.required<TestimonialsOptions>();
  readonly reviews = input.required<readonly Review[]>();
}
