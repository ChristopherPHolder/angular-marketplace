import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTwoColumnsOptions } from '../two-columns-options';

/** The one everybody knows: pictures on one side, everything to decide with on the other. */
@Component({
  selector: 'layout-details-two-columns-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './two-columns-desktop.html',
  styleUrl: './two-columns-desktop.scss',
  host: { '[attr.data-media]': 'settings().media' },
})
export class TwoColumnsDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTwoColumnsOptions(this.options()),
  );
}
