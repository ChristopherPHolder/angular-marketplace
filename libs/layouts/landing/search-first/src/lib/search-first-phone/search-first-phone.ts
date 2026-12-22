import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { readSearchFirstOptions } from '../search-first-options';

/** The search never leaves the screen: it sticks to the bottom, close to the thumb, or to the top. */
@Component({
  selector: 'layout-landing-search-first-phone',
  imports: [NgTemplateOutlet],
  templateUrl: './search-first-phone.html',
  styleUrl: './search-first-phone.scss',
  host: { '[attr.data-search-at]': 'settings().searchAt' },
})
export class SearchFirstPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSearchFirstOptions(this.options()),
  );
}
