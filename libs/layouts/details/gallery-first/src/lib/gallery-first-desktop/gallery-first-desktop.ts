import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readGalleryFirstOptions } from '../gallery-first-options';

/** Pictures from edge to edge. Below them one slim bar with the name, the price and the buttons stays in view. */
@Component({
  selector: 'layout-details-gallery-first-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './gallery-first-desktop.html',
  styleUrl: './gallery-first-desktop.scss',
  host: { '[attr.data-height]': 'settings().height' },
})
export class GalleryFirstDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readGalleryFirstOptions(this.options()),
  );
}
