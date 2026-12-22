import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readCompactOptions } from '../compact-options';

/** The whole listing in one row at the top, like a line of a table that grew. Details fill three columns below. */
@Component({
  selector: 'layout-details-compact-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './compact-desktop.html',
  styleUrl: './compact-desktop.scss',
  host: { '[attr.data-thumbnail]': 'settings().thumbnail' },
})
export class CompactDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readCompactOptions(this.options()),
  );
}
