import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';

/** What people look for in a promotion. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-promotion-highlight',
  imports: [Icon, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './promotion-highlight.html',
  styleUrl: './promotion-highlight.scss',
})
export class PromotionHighlight {
  readonly promotion = input.required<Promotion>();
}
