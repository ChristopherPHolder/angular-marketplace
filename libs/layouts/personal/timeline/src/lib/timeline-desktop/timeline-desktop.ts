import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTimelineOptions } from '../timeline-options';

/** What happened is on one side of the line, what is worth knowing on the other. */
@Component({
  selector: 'layout-personal-timeline-desktop',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './timeline-desktop.html',
  styleUrl: './timeline-desktop.scss',
  host: { '[attr.data-line]': 'settings().line' },
})
export class TimelineDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTimelineOptions(this.options()),
  );
}
