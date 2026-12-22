import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTwoColumnsOptions } from '../two-columns-options';

/** Pictures up to the edges, then the text. What to do next waits in a bar at the bottom. */
@Component({
  selector: 'layout-details-two-columns-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './two-columns-phone.html',
  styleUrl: './two-columns-phone.scss',
})
export class TwoColumnsPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTwoColumnsOptions(this.options()),
  );
}
