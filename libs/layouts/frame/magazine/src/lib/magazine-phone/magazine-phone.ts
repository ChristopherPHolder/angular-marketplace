import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readMagazineOptions } from '../magazine-options';

/** A cover line on top and the sections as a strip to swipe through, like leafing. */
@Component({
  selector: 'layout-frame-magazine-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './magazine-phone.html',
  styleUrl: './magazine-phone.scss',
  host: {
    '[attr.data-masthead]': 'settings().masthead',
    '[attr.data-rules]': 'settings().rules',
  },
})
export class MagazinePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readMagazineOptions(this.options()),
  );
}
