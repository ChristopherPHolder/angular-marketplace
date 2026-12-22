import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readOnePageOptions } from '../one-page-options';

/** One page from top to bottom. The order folds into a line at the top so the first field is in sight. */
@Component({
  selector: 'layout-checkout-one-page-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './one-page-phone.html',
  styleUrl: './one-page-phone.scss',
})
export class OnePagePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readOnePageOptions(this.options()),
  );
}
