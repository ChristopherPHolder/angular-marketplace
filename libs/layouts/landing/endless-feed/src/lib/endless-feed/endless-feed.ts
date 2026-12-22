import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { ENDLESS_FEED_OPTIONS } from '../endless-feed-options';

/**
 * A feed without an end. The parts that would come after it stay in view at its
 * sides, and on a phone behind a button.
 */
@Component({
  selector: 'layout-landing-endless-feed',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './endless-feed.html',
  styleUrl: './endless-feed.scss',
  host: {
    '(window:scroll)': 'isDeep.set(isFarDown())',
    '[attr.data-width]': 'options().width',
  },
})
export class EndlessFeed {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(ENDLESS_FEED_OPTIONS.standard, {
    transform: ENDLESS_FEED_OPTIONS.read,
  });

  protected readonly isDeep = signal(false);

  protected isFarDown(): boolean {
    return window.scrollY > window.innerHeight;
  }

  protected goUp(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
