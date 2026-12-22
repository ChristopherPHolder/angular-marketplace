import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSplitScreenOptions } from '../split-screen-options';

/** Half the window belongs to the pictures and never moves. The other half is the listing, with its buttons at the bottom. */
@Component({
  selector: 'layout-details-split-screen-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './split-screen-desktop.html',
  styleUrl: './split-screen-desktop.scss',
  host: { '[attr.data-media-side]': 'settings().mediaSide' },
})
export class SplitScreenDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSplitScreenOptions(this.options()),
  );
}
