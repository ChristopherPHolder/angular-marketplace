import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { DEFAULTS, readOptions } from '../endless-feed-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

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
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly aboutId = `layout-about-${count++}`;
  protected readonly isDeep = signal(false);

  protected isFarDown(): boolean {
    return window.scrollY > window.innerHeight;
  }

  protected goUp(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
