import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Question } from '@marketplace/entities/question/model';
import { QuestionCard } from '@marketplace/entities/question/ui';
import { QuestionsAndAnswersOptions } from '../questions-and-answers-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'listing-questions-and-answers-carousel',
  imports: [QuestionCard, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="1.4"
    [itemsPerViewWide]="4"
  >
    @for (item of questions(); track item.id) {
      <ds-swiper-slide
        ><entity-question-card [question]="item"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class QuestionsAndAnswersCarousel {
  readonly options = input.required<QuestionsAndAnswersOptions>();
  readonly questions = input.required<readonly Question[]>();
}
