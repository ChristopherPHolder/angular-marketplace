import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readGalleryFirstOptions } from '../gallery-first-options';

/** The pictures come first and stay behind the page, which is pulled over them like a sheet. */
@Component({
  selector: 'layout-details-gallery-first-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './gallery-first-phone.html',
  styleUrl: './gallery-first-phone.scss',
  host: { '[attr.data-height]': 'settings().height' },
})
export class GalleryFirstPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readGalleryFirstOptions(this.options()),
  );
}
