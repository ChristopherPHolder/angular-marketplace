import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readMagazineOptions } from '../magazine-options';

/** A printed page: a large name between double lines, a text column and a narrow one in the margin. */
@Component({
  selector: 'layout-frame-magazine-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './magazine-desktop.html',
  styleUrl: './magazine-desktop.scss',
  host: {
    '[attr.data-masthead]': 'settings().masthead',
    '[attr.data-rules]': 'settings().rules',
  },
})
export class MagazineDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readMagazineOptions(this.options()),
  );
}
