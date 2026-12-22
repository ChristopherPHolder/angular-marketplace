import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readLongStoryOptions } from '../long-story-options';

/** One long read with a line at the top that says how far you are. */
@Component({
  selector: 'layout-details-long-story-phone',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './long-story-phone.html',
  styleUrl: './long-story-phone.scss',
})
export class LongStoryPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readLongStoryOptions(this.options()),
  );
}
