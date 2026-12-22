import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Reveal } from '@marketplace/core/motion/ui';
import { TIMELINE_OPTIONS } from '../timeline-options';

/**
 * A line from today into the past, with what happened on one side and what is
 * worth knowing on the other. On a phone it runs down the left of the screen.
 */
@Component({
  selector: 'layout-personal-timeline',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss',
  host: { '[attr.data-line]': 'options().line' },
})
export class Timeline {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(TIMELINE_OPTIONS.standard, {
    transform: TIMELINE_OPTIONS.read,
  });
}
