import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Promotion } from '@marketplace/entities/promotion/model';

/**
 * What a promotion gives, in words: "20% off". Only what it says about itself.
 */
@Component({
  selector: 'blocks-banners-offer',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './banners-offer.html',
})
export class BannersOffer {
  readonly promotion = input.required<Promotion>();
}
