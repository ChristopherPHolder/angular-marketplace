import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { LONG_STORY_OPTIONS } from '../long-story-options';

/**
 * Set like an article: a narrow text, notes in the margin, chapters to jump
 * between, and a line at the top that says how far you are.
 */
@Component({
  selector: 'layout-details-long-story',
  imports: [Button, NgTemplateOutlet, Only, TextPipe],
  templateUrl: './long-story.html',
  styleUrl: './long-story.scss',
  host: { '[attr.data-measure]': 'options().measure' },
})
export class LongStory {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(LONG_STORY_OPTIONS.standard, {
    transform: LONG_STORY_OPTIONS.read,
  });

  /** Links to `#part` would leave the page, because a market has a base address. */
  protected goTo(part: HTMLElement): void {
    part.scrollIntoView?.({ behavior: 'smooth' });
    part.focus({ preventScroll: true });
  }
}
