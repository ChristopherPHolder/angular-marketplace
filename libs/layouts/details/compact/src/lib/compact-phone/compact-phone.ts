import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readCompactOptions } from '../compact-options';

/** For people who open fifty of these a day: a small picture, the facts beside it, the rest folded. */
@Component({
  selector: 'layout-details-compact-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './compact-phone.html',
  styleUrl: './compact-phone.scss',
  host: { '[attr.data-thumbnail]': 'settings().thumbnail' },
})
export class CompactPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readCompactOptions(this.options()),
  );
}
