import { Component, input, output } from '@angular/core';
import {
  BannersAction,
  BannersCode,
  BannersOffer,
} from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { AnnouncementStripOptions } from '../announcement-strip-options';

/** Two lines, a code to copy and a button to use it. */
@Component({
  selector: 'blocks-announcement-strip-with-buttons',
  imports: [
    BannersAction,
    BannersCode,
    BannersOffer,
    Icon,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './announcement-strip-with-buttons.html',
  styleUrl: './announcement-strip-with-buttons.scss',
})
export class AnnouncementStripWithButtons {
  readonly options = input.required<AnnouncementStripOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
  readonly closed = output<void>();
}
