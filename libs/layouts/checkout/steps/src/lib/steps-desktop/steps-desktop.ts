import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readStepsOptions } from '../steps-options';

/** Where you are on the left, what to do in the middle, what you get on the right. */
@Component({
  selector: 'layout-checkout-steps-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './steps-desktop.html',
  styleUrl: './steps-desktop.scss',
  host: { '[attr.data-progress]': 'settings().progress' },
})
export class StepsDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStepsOptions(this.options()),
  );
}
