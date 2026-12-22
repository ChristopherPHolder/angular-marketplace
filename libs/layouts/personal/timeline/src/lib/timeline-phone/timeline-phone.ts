import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTimelineOptions } from '../timeline-options';

/** A line runs down the left of the screen, from today into the past. */
@Component({
  selector: 'layout-personal-timeline-phone',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './timeline-phone.html',
  styleUrl: './timeline-phone.scss',
})
export class TimelinePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTimelineOptions(this.options()),
  );
}
