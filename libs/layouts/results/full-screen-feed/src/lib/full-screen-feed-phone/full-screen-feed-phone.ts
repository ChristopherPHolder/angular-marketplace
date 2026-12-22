import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readFullScreenFeedOptions } from '../full-screen-feed-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** One result per screen, like short videos. Everything else floats on top. */
@Component({
  selector: 'layout-results-full-screen-feed-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './full-screen-feed-phone.html',
  styleUrl: './full-screen-feed-phone.scss',
})
export class FullScreenFeedPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFullScreenFeedOptions(this.options()),
  );
  protected readonly panelId = `layout-panel-${count++}`;

  protected move(feed: HTMLElement, screens: number): void {
    feed.scrollBy?.({ top: screens * feed.clientHeight, behavior: 'smooth' });
  }
}
