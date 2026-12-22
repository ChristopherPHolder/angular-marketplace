import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  viewChild,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readLongStoryOptions } from '../long-story-options';

/** Set like an article: a narrow text, notes in the margin, and the chapters at the other side to jump between. */
@Component({
  selector: 'layout-details-long-story-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './long-story-desktop.html',
  styleUrl: './long-story-desktop.scss',
  host: { '[attr.data-measure]': 'settings().measure' },
})
export class LongStoryDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readLongStoryOptions(this.options()),
  );
  protected readonly story = viewChild<ElementRef<HTMLElement>>('storyPart');
  protected readonly decide = viewChild<ElementRef<HTMLElement>>('decidePart');
  protected readonly next = viewChild<ElementRef<HTMLElement>>('nextPart');

  /** Links to `#part` would leave the page, because a market has a base address. */
  protected goTo(part?: ElementRef<HTMLElement>): void {
    part?.nativeElement.scrollIntoView?.({ behavior: 'smooth' });
    part?.nativeElement.focus({ preventScroll: true });
  }
}
