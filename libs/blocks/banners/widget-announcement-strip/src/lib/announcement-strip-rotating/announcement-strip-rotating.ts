import { Component, input } from '@angular/core';
import { BannersOffer, BannersTurns } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';
import { AnnouncementStripOptions } from '../announcement-strip-options';

/** One after the other rolls into view, like the drum of a slot machine. */
@Component({
  selector: 'blocks-announcement-strip-rotating',
  imports: [BannersOffer, BannersTurns, Icon, PromotionTitlePipe, TextPipe],
  template: `<div
    class="strip"
    blocksBannersTurns
    #turns="turns"
    role="region"
    [attr.aria-label]="'Announcements' | text"
    [count]="promotions().length"
    [seconds]="options().seconds"
  >
    <button
      type="button"
      class="close"
      [attr.aria-label]="'Previous' | text"
      (click)="turns.previous()"
    >
      <ds-icon name="chevron-up" />
    </button>
    <ul [attr.aria-live]="turns.isPlaying() ? 'off' : 'polite'">
      @for (one of promotions(); track one.id) {
        <li
          [attr.data-place]="
            $index === turns.at()
              ? 'here'
              : $index < turns.at()
                ? 'above'
                : 'below'
          "
          [attr.inert]="$index === turns.at() ? null : ''"
        >
          <strong>{{ one | promotionTitle }}</strong>
          <span><blocks-banners-offer [promotion]="one" /></span>
        </li>
      }
    </ul>
    <button
      type="button"
      class="close"
      [attr.aria-label]="'Next' | text"
      (click)="turns.next()"
    >
      <ds-icon name="chevron-down" />
    </button>
    <button
      type="button"
      class="close"
      [attr.aria-label]="(turns.isPlaying() ? 'Pause' : 'Play') | text"
      (click)="turns.toggle()"
    >
      <ds-icon [name]="turns.isPlaying() ? 'pause' : 'play'" />
    </button>
  </div>`,
  styleUrl: './announcement-strip-rotating.scss',
})
export class AnnouncementStripRotating {
  readonly options = input.required<AnnouncementStripOptions>();
  readonly promotions = input.required<readonly Promotion[]>();
}
