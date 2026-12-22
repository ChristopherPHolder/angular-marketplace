import { Pipe, PipeTransform } from '@angular/core';
import { Review, reviewTitle } from '@marketplace/entities/review/model';

/** What it is called: `{{ review | reviewTitle }}`. Nothing while there is none. */
@Pipe({ name: 'reviewTitle' })
export class ReviewTitlePipe implements PipeTransform {
  transform(review: Review | null | undefined): string {
    return review ? reviewTitle(review) : '';
  }
}
