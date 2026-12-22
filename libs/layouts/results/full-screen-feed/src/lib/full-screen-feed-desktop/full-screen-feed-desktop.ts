import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readFullScreenFeedOptions } from '../full-screen-feed-options';

/** A tall stage in the middle, tools on both sides. The arrow keys go from result to result. */
@Component({
  selector: 'layout-results-full-screen-feed-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './full-screen-feed-desktop.html',
  styleUrl: './full-screen-feed-desktop.scss',
})
export class FullScreenFeedDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFullScreenFeedOptions(this.options()),
  );
  protected move(feed: HTMLElement, screens: number, event?: Event): void {
    event?.preventDefault();
    feed.scrollBy?.({ top: screens * feed.clientHeight, behavior: 'smooth' });
  }
}
