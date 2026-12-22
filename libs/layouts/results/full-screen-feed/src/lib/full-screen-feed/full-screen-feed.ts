import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { DEFAULTS, readOptions } from '../full-screen-feed-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * One result per screen, like short videos, on a tall stage with the tools at its
 * side. On a phone it fills the screen, and everything else floats on top.
 */
@Component({
  selector: 'layout-results-full-screen-feed',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './full-screen-feed.html',
  styleUrl: './full-screen-feed.scss',
  host: { '[class.dim]': 'options().dim' },
})
export class FullScreenFeed {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly panelId = `layout-panel-${count++}`;

  protected move(feed: HTMLElement, screens: number, event?: Event): void {
    event?.preventDefault();
    feed.scrollBy?.({ top: screens * feed.clientHeight, behavior: 'smooth' });
  }
}
