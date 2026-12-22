import { Pipe, PipeTransform } from '@angular/core';
import {
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';

/** What it is called: `{{ promotion | promotionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'promotionTitle' })
export class PromotionTitlePipe implements PipeTransform {
  transform(promotion: Promotion | null | undefined): string {
    return promotion ? promotionTitle(promotion) : '';
  }
}
